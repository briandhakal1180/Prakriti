<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (! AdminUser::where('email', 'admin@prakritiosti.com')->exists()) {
            AdminUser::create([
                'name' => 'Admin',
                'email' => 'admin@prakritiosti.com',
                'password' => Hash::make('prakriti2024'),
            ]);
        }
    }
}
