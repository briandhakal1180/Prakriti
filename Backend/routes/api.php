<?php

use App\Models\AdminUser;
use App\Models\Appointment;
use App\Models\ContactMessage;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\PersonalAccessToken;

const SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

Route::get('/ping', fn () => [
    'message' => 'pong',
    'app' => config('app.name'),
    'time' => now()->toIso8601String(),
]);

Route::post('/contact', function (Request $request) {
    $data = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255'],
        'service' => ['nullable', 'string', 'max:255'],
        'subject' => ['nullable', 'string', 'max:255'],
        'message' => ['nullable', 'string', 'max:5000'],
    ]);

    ContactMessage::create($data);
    Log::info('Contact form submission', $data);

    return response()->json(['message' => 'Merci! Your message has been received.'], 201);
})->middleware('throttle:10,1');

// --- public booking ---
Route::get('/appointments/availability', function (Request $request) {
    $request->validate(['date' => ['required', 'date', 'after_or_equal:today']]);

    $taken = Appointment::where('date', $request->date)
        ->where('status', '!=', 'cancelled')
        ->pluck('time_slot')
        ->all();

    return [
        'date' => $request->date,
        'slots' => array_map(
            fn ($time) => ['time' => $time, 'taken' => in_array($time, $taken)],
            SLOTS
        ),
    ];
});

Route::post('/appointments', function (Request $request) {
    $data = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255'],
        'phone' => ['nullable', 'string', 'max:255'],
        'service' => ['required', 'string', 'max:255'],
        'date' => ['required', 'date', 'after_or_equal:today'],
        'time_slot' => ['required', 'in:'.implode(',', SLOTS)],
    ]);

    try {
        $appointment = Appointment::create($data + ['status' => 'pending']);
    } catch (UniqueConstraintViolationException) {
        return response()->json(['message' => 'That time slot was just taken — please pick another.'], 409);
    }

    Log::info('Appointment booked', $data);

    return response()->json($appointment, 201);
})->middleware('throttle:10,1');

// --- admin auth ---
Route::post('/admin/login', function (Request $request) {
    $data = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required', 'string'],
    ]);

    $admin = AdminUser::where('email', $data['email'])->first();
    if (! $admin || ! Hash::check($data['password'], $admin->password)) {
        return response()->json(['message' => 'Invalid credentials.'], 401);
    }

    return ['token' => $admin->createToken('admin')->plainTextToken, 'admin' => $admin];
})->middleware('throttle:6,1');

function admin(Request $request): AdminUser
{
    $token = PersonalAccessToken::findToken((string) $request->bearerToken());
    $admin = $token?->tokenable;

    abort_unless($admin instanceof AdminUser, 401, 'Unauthorized.');

    return $admin;
}

Route::get('/admin/me', fn (Request $r) => admin($r));
Route::post('/admin/logout', function (Request $r) {
    admin($r)->currentAccessToken()->delete();

    return ['message' => 'Logged out.'];
});

Route::get('/admin/stats', function (Request $r) {
    admin($r);

    return [
        'appointments' => Appointment::count(),
        'pending' => Appointment::where('status', 'pending')->count(),
        'confirmed' => Appointment::where('status', 'confirmed')->count(),
        'messages' => ContactMessage::count(),
        'unread' => ContactMessage::where('is_read', false)->count(),
    ];
});

Route::get('/admin/appointments', function (Request $r) {
    admin($r);

    return Appointment::orderBy('date')->orderBy('time_slot')->get();
});
Route::get('/admin/messages', function (Request $r) {
    admin($r);

    return ContactMessage::latest()->get();
});

Route::patch('/admin/appointments/{appointment}', function (Request $r, Appointment $appointment) {
    admin($r);
    $data = $r->validate(['status' => ['required', 'in:pending,confirmed,cancelled']]);
    $appointment->update($data);

    return $appointment;
});
Route::delete('/admin/appointments/{appointment}', fn (Request $r, Appointment $appointment) => admin($r) ? (int) $appointment->delete() : null);

Route::patch('/admin/messages/{message}', function (Request $r, ContactMessage $message) {
    admin($r);
    $data = $r->validate(['is_read' => ['required', 'boolean']]);
    $message->update($data);

    return $message;
});
Route::delete('/admin/messages/{message}', fn (Request $r, ContactMessage $message) => admin($r) ? (int) $message->delete() : null);

// --- admin management ---
Route::get('/admin/admins', function (Request $r) {
    admin($r);

    return AdminUser::orderBy('id')->get();
});

Route::post('/admin/admins', function (Request $r) {
    admin($r);
    $data = $r->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255', 'unique:admin_users,email'],
        'password' => ['required', 'string', 'min:8'],
    ]);
    $data['password'] = Hash::make($data['password']);

    return response()->json(AdminUser::create($data), 201);
});

Route::patch('/admin/admins/{target}', function (Request $r, AdminUser $target) {
    $current = admin($r);
    $data = $r->validate([
        'name' => ['sometimes', 'string', 'max:255'],
        'email' => ['sometimes', 'email', 'max:255', 'unique:admin_users,email,'.$target->id],
        'password' => ['sometimes', 'string', 'min:8'],
    ]);
    if (isset($data['password'])) {
        $data['password'] = Hash::make($data['password']);
    }
    $target->update($data);

    return $target;
});

Route::delete('/admin/admins/{target}', function (Request $r, AdminUser $target) {
    admin($r);
    if (AdminUser::count() <= 1) {
        return response()->json(['message' => 'Cannot delete the last admin.'], 403);
    }

    return (int) $target->delete();
});

Route::patch('/admin/me', function (Request $r) {
    $admin = admin($r);
    $data = $r->validate([
        'name' => ['sometimes', 'string', 'max:255'],
        'email' => ['sometimes', 'email', 'max:255', 'unique:admin_users,email,'.$admin->id],
        'password' => ['sometimes', 'string', 'min:8'],
    ]);
    if (isset($data['password'])) {
        $data['password'] = Hash::make($data['password']);
    }
    $admin->update($data);

    return $admin;
});
