"use client";

import { useEffect, useState } from "react";
import { api, getToken, setToken } from "@/lib/api";
import WordReveal from "@/components/word-reveal";

type Admin = { id: number; name: string; email: string };
type Appointment = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  service: string;
  date: string;
  time_slot: string;
  status: string;
};
type Message = {
  id: number;
  name: string;
  email: string;
  subject?: string;
  message?: string;
  is_read: boolean;
  created_at: string;
};

const field =
  "w-full border border-primary bg-cream px-4 py-3 text-[0.95rem] outline-none transition-colors duration-300 placeholder:text-ink/40 focus:bg-sand";
const label = "mb-2 block text-sm font-medium";

const TABS = ["Dashboard", "Appointments", "Inquiries", "Admins"] as const;

export default function AdminPage() {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Dashboard");

  useEffect(() => {
    api("/api/admin/me")
      .then((a) => setAdmin(a))
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <section className="p-16 text-center">Loading…</section>;

  return admin ? (
    <Panel admin={admin} onLogout={() => { setToken(null); setAdmin(null); }} tab={tab} setTab={setTab} />
  ) : (
    <Login onLogin={(a) => setAdmin(a)} />
  );
}

function Login({ onLogin }: { onLogin: (a: Admin) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { token, admin } = await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setToken(token);
      onLogin(admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-[70dvh] max-w-[95vw] items-center justify-center px-5 py-16">
      <form onSubmit={submit} className="w-full max-w-[420px] border border-primary bg-sand p-[30px]">
        <h4 className="eyebrow text-[1.75rem] md:text-[2.5rem]"><WordReveal>
          <i>restricted area</i>
        </WordReveal></h4>
        <h1 className="display text-[2.3rem] md:text-[3rem]"><WordReveal>Admin Login</WordReveal></h1>
        <div className="mt-8 flex flex-col gap-5">
          <div>
            <label htmlFor="ad-email" className={label}>Email</label>
            <input id="ad-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="ad-pass" className={label}>Password</label>
            <input id="ad-pass" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
          </div>
          {error && <p className="meta-label text-primary">{error}</p>}
          <button type="submit" className="btn" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </div>
      </form>
    </section>
  );
}

function Panel({
  admin,
  onLogout,
  tab,
  setTab,
}: {
  admin: Admin;
  onLogout: () => void;
  tab: (typeof TABS)[number];
  setTab: (t: (typeof TABS)[number]) => void;
}) {
  return (
    <section className="mx-auto min-h-[80dvh] max-w-[95vw] px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-5 border-b-2 border-primary pb-6">
        <div>
          <h4 className="eyebrow text-[1.5rem]"><WordReveal>
            <i>admin panel</i>
          </WordReveal></h4>
          <h1 className="display text-[2.3rem]"><WordReveal>Prakriti Osti</WordReveal></h1>
        </div>
        <nav className="flex flex-wrap gap-1" aria-label="Admin sections">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-[1.2em] py-[0.7em] text-[0.8rem] font-bold uppercase tracking-[0.05em] transition-colors duration-300 ${
                tab === t ? "bg-primary text-ink" : "hover:text-primary"
              }`}
            >
              {t}
            </button>
          ))}
          <button onClick={onLogout} className="px-[1.2em] py-[0.7em] text-[0.8rem] font-bold uppercase tracking-[0.05em] text-primary transition-colors duration-300 hover:text-ink">
            Log out ({admin.name})
          </button>
        </nav>
      </div>
      <div className="pt-10">
        {tab === "Dashboard" && <Dashboard />}
        {tab === "Appointments" && <Appointments />}
        {tab === "Inquiries" && <Inquiries />}
        {tab === "Admins" && <Admins current={admin} />}
      </div>
    </section>
  );
}

function Dashboard() {
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    api("/api/admin/stats").then(setStats).catch(() => {});
  }, []);
  if (!stats) return <p>Loading…</p>;
  const cards = [
    ["Appointments", stats.appointments],
    ["Pending", stats.pending],
    ["Confirmed", stats.confirmed],
    ["Inquiries", stats.messages],
    ["Unread", stats.unread],
  ];
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map(([label, n]) => (
        <div key={label} className="border border-primary bg-sand p-[30px]">
          <div className="display text-[3rem] text-primary">{n}</div>
          <h5 className="meta-label mt-2"><WordReveal>{label}</WordReveal></h5>
        </div>
      ))}
    </div>
  );
}

const statusColor: Record<string, string> = {
  pending: "text-primary",
  confirmed: "text-ink",
  cancelled: "text-ink/40 line-through",
};

function Appointments() {
  const [list, setList] = useState<Appointment[] | null>(null);
  const reload = () => api("/api/admin/appointments").then(setList).catch(() => {});
  useEffect(() => { reload(); }, []);

  async function act(id: number, method: string, body?: string) {
    try {
      await api(`/api/admin/appointments/${id}`, { method, body });
      reload();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed");
    }
  }

  if (!list) return <p>Loading…</p>;
  if (!list.length) return <p>No appointments yet.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-[0.95rem]">
        <thead>
          <tr className="meta-label border-b-2 border-primary">
            {["Date", "Time", "Name", "Email", "Service", "Status", "Actions"].map((h) => (
              <th key={h} className="px-3 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((a) => (
            <tr key={a.id} className="border-b border-primary/50">
              <td className="px-3 py-3">{a.date}</td>
              <td className="px-3 py-3">{a.time_slot}</td>
              <td className="px-3 py-3">{a.name}</td>
              <td className="px-3 py-3">{a.email}</td>
              <td className="px-3 py-3">{a.service}</td>
              <td className={`px-3 py-3 font-bold uppercase text-xs ${statusColor[a.status] ?? ""}`}>{a.status}</td>
              <td className="flex flex-wrap gap-2 px-3 py-3">
                {a.status !== "confirmed" && (
                  <button onClick={() => act(a.id, "PATCH", JSON.stringify({ status: "confirmed" }))} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">
                    Confirm
                  </button>
                )}
                {a.status !== "cancelled" && (
                  <button onClick={() => act(a.id, "PATCH", JSON.stringify({ status: "cancelled" }))} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">
                    Cancel
                  </button>
                )}
                <button onClick={() => confirm(`Delete appointment of ${a.name}?`) && act(a.id, "DELETE")} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Inquiries() {
  const [list, setList] = useState<Message[] | null>(null);
  const reload = () => api("/api/admin/messages").then(setList).catch(() => {});
  useEffect(() => { reload(); }, []);

  async function toggle(m: Message) {
    try {
      await api(`/api/admin/messages/${m.id}`, { method: "PATCH", body: JSON.stringify({ is_read: !m.is_read }) });
      reload();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed");
    }
  }
  async function del(m: Message) {
    if (!confirm(`Delete inquiry from ${m.name}?`)) return;
    try {
      await api(`/api/admin/messages/${m.id}`, { method: "DELETE" });
      reload();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed");
    }
  }

  if (!list) return <p>Loading…</p>;
  if (!list.length) return <p>No inquiries yet.</p>;
  return (
    <div className="flex flex-col gap-4">
      {list.map((m) => (
        <article key={m.id} className={`border border-primary p-[30px] ${m.is_read ? "bg-cream" : "bg-sand"}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h4 className="font-sans text-[1.1rem] font-bold leading-[1.4em]"><WordReveal>
                {m.subject || "(no subject)"}
                {!m.is_read && <span className="ml-3 rounded-full bg-primary px-2 py-0.5 text-[0.6rem] uppercase">New</span>}
              </WordReveal></h4>
              <p className="text-base text-ink/60">
                {m.name} — {m.email} — {new Date(m.created_at).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggle(m)} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">
                {m.is_read ? "Mark unread" : "Mark read"}
              </button>
              <button onClick={() => del(m)} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">
                Delete
              </button>
            </div>
          </div>
          {m.message && <p className="mt-4 border-t border-primary/40 pt-4">{m.message}</p>}
        </article>
      ))}
    </div>
  );
}

function Admins({ current }: { current: Admin }) {
  const [list, setList] = useState<Admin[] | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [editing, setEditing] = useState<number | null>(null);
  const [edit, setEdit] = useState({ name: "", email: "", password: "" });
  const [me, setMe] = useState(current);
  const [account, setAccount] = useState({ name: current.name, email: current.email, password: "" });
  const [msg, setMsg] = useState("");

  const reload = () => api("/api/admin/admins").then(setList).catch(() => {});
  useEffect(() => { reload(); }, []);

  async function run(fn: () => Promise<unknown>, ok: string) {
    setMsg("");
    try {
      await fn();
      setMsg(ok);
      reload();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed");
    }
  }

  if (!list) return <p>Loading…</p>;
  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
      <div>
        <h3 className="display text-[2rem]"><WordReveal>Admin Accounts</WordReveal></h3>
        <table className="mt-6 w-full text-left text-[0.95rem]">
          <thead>
            <tr className="meta-label border-b-2 border-primary">
              {["Name", "Email", "Actions"].map((h) => (
                <th key={h} className="px-3 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id} className="border-b border-primary/50">
                {editing === a.id ? (
                  <>
                    <td className="px-3 py-3"><input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className={field} /></td>
                    <td className="px-3 py-3"><input value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} className={field} /></td>
                    <td className="flex flex-wrap gap-2 px-3 py-3">
                      <input type="password" placeholder="New password" value={edit.password} onChange={(e) => setEdit({ ...edit, password: e.target.value })} className={`${field} max-w-[180px]`} />
                      <button onClick={() => run(() => api(`/api/admin/admins/${a.id}`, { method: "PATCH", body: JSON.stringify({ name: edit.name, email: edit.email, ...(edit.password ? { password: edit.password } : {}) }) }).then(() => setEditing(null)), "Updated.")} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">Save</button>
                      <button onClick={() => setEditing(null)} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-3 py-3">{a.name}{a.id === current.id && <span className="ml-2 text-xs text-primary">(you)</span>}</td>
                    <td className="px-3 py-3">{a.email}</td>
                    <td className="flex flex-wrap gap-2 px-3 py-3">
                      <button onClick={() => { setEditing(a.id); setEdit({ name: a.name, email: a.email, password: "" }); }} className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary">Edit</button>
                      <button
                        disabled={a.id === current.id || list.length <= 1}
                        onClick={() => confirm(`Delete admin ${a.name}?`) && run(() => api(`/api/admin/admins/${a.id}`, { method: "DELETE" }), "Deleted.")}
                        className="border border-primary px-3 py-1 text-xs font-bold uppercase hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/* add admin */}
        <h3 className="display mt-10 text-[2rem]"><WordReveal>Add Admin</WordReveal></h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(() => api("/api/admin/admins", { method: "POST", body: JSON.stringify(form) }).then(() => setForm({ name: "", email: "", password: "" })), "Admin added.");
          }}
          className="mt-4 grid max-w-[500px] gap-4"
        >
          <input placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
          <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
          <input type="password" placeholder="Password (min 8 chars)" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={field} />
          <button type="submit" className="btn self-start max-md:px-[25px] max-md:py-[10px]">Add</button>
        </form>
      </div>

      {/* my login details */}
      <aside className="h-fit border border-primary bg-sand p-[30px]">
        <h4 className="eyebrow text-[1.5rem]"><WordReveal>
          <i>my login details</i>
        </WordReveal></h4>
        <h3 className="display mt-1 text-[1.6rem]"><WordReveal>My Account</WordReveal></h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(
              () =>
                api("/api/admin/me", {
                  method: "PATCH",
                  body: JSON.stringify({ name: account.name, email: account.email, ...(account.password ? { password: account.password } : {}) }),
                }).then((a: Admin) => { setMe(a); setAccount({ ...account, password: "" }); }),
              "Login details updated."
            );
          }}
          className="mt-6 flex flex-col gap-4"
        >
          <div>
            <label className={label}>Name</label>
            <input required value={account.name} onChange={(e) => setAccount({ ...account, name: e.target.value })} className={field} />
          </div>
          <div>
            <label className={label}>Email</label>
            <input type="email" required value={account.email} onChange={(e) => setAccount({ ...account, email: e.target.value })} className={field} />
          </div>
          <div>
            <label className={label}>New password (leave blank to keep)</label>
            <input type="password" minLength={8} placeholder="••••••••" value={account.password} onChange={(e) => setAccount({ ...account, password: e.target.value })} className={field} />
          </div>
          <button type="submit" className="btn self-start max-md:px-[25px] max-md:py-[10px]">Update</button>
          {msg && <p className="meta-label text-primary">{msg}</p>}
          <p className="text-base text-ink/50">Signed in as {me.email}</p>
        </form>
      </aside>
    </div>
  );
}
