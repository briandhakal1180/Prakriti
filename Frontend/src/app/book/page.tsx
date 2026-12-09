"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import WordReveal from "@/components/word-reveal";

const BOOK_SERVICES = [
  "Styling",
  "Shopping",
  "Edit",
  "Online Styling",
  "Personal Shopping",
  "Style Reset",
];

type Slot = { time: string; taken: boolean };

const field =
  "w-full border border-primary bg-cream px-5 py-4 outline-none transition-colors duration-300 placeholder:text-ink focus:bg-sand";
const label = "mb-2 block font-medium";

export default function BookPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Styling", date: "", time_slot: "" });
  const [slots, setSlots] = useState<Slot[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState<{ date: string; time_slot: string; service: string } | null>(null);

  useEffect(() => {
    if (!form.date) return;
    let alive = true;
    api(`/api/appointments/availability?date=${form.date}`)
      .then((d) => {
        if (alive) setSlots(d.slots);
      })
      .catch(() => {
        if (alive) setSlots([]);
      });
    return () => {
      alive = false;
    };
  }, [form.date]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (form.date < new Date().toISOString().slice(0, 10)) {
      setError("Please pick a date from today onwards.");
      return;
    }
    setStatus("sending");
    try {
      const a = await api("/api/appointments", { method: "POST", body: JSON.stringify(form) });
      setBooked(a);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
      if (form.date) {
        api(`/api/appointments/availability?date=${form.date}`).then((d) => setSlots(d.slots));
      }
    }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const setDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSlots([]);
    setForm((f) => ({ ...f, date: e.target.value, time_slot: "" }));
  };

  return (
    <section className="mx-auto max-w-[95vw] px-5 py-[8%] max-md:py-10">
      <div className="grid gap-[8%] max-md:gap-10 lg:grid-cols-2">
        {/* intro */}
        <div>
          <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
            <i>reserve your</i>
          </WordReveal></h4>
          <h2 className="display text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
            Book an Appointment
          </WordReveal></h2>
          <p className="lede mt-6 max-w-[500px]">
            Pick a date and a time slot that suits you, tell me what you need,
            and I&apos;ll confirm your session personally.
          </p>
          <div className="mt-10 flex flex-col gap-4">
            {[
              ["01", "Choose a date and an available time slot"],
              ["02", "Tell me which service you are interested in"],
              ["03", "Receive a confirmation within 24 hours"],
            ].map(([n, text]) => (
              <div key={n} className="flex items-start gap-5 border-b border-primary pb-4">
                <span className="font-medium text-primary">{n}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* form */}
        {status === "done" && booked ? (
          <div className="flex flex-col items-start justify-center border border-primary bg-sand p-[30px]">
            <h4 className="eyebrow text-[2.2rem]"><WordReveal>
              <i>Merci!</i>
            </WordReveal></h4>
            <h3 className="display mt-1 text-[2rem]"><WordReveal>Appointment Requested</WordReveal></h3>
            <p className="mt-4">
              {booked.service} on {booked.date} at {booked.time_slot}. I&apos;ll
              confirm within 24 hours — see you soon!
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setSlots([]);
                setForm({ name: "", email: "", phone: "", service: "Styling", date: "", time_slot: "" });
                setBooked(null);
              }}
              className="btn mt-8"
            >
              Book another
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-6 border border-primary bg-sand p-[30px]">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className={label}>Your name</label>
                <input id="bk-name" required maxLength={255} value={form.name} onChange={set("name")} className={field} />
              </div>
              <div>
                <label htmlFor="bk-email" className={label}>Your email</label>
                <input id="bk-email" type="email" required maxLength={255} autoComplete="email" value={form.email} onChange={set("email")} className={field} />
              </div>
              <div>
                <label htmlFor="bk-phone" className={label}>Phone (optional)</label>
                <input id="bk-phone" maxLength={255} value={form.phone} onChange={set("phone")} className={field} />
              </div>
              <div>
                <label htmlFor="bk-service" className={label}>Service</label>
                <select id="bk-service" value={form.service} onChange={set("service")} className={field}>
                  {BOOK_SERVICES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="bk-date" className={label}>Pick a date</label>
              <input
                id="bk-date"
                type="date"
                required
                value={form.date}
                onChange={setDate}
                className={field}
              />
            </div>
            {form.date && (
              <div>
                <span className={label}>Pick a time slot</span>
                <div className="grid grid-cols-4 gap-2 max-sm:grid-cols-3">
                  {slots.length === 0 && <p className="col-span-4">No slots available on this date.</p>}
                  {slots.map((s) => (
                    <button
                      type="button"
                      key={s.time}
                      disabled={s.taken}
                      onClick={() => setForm((f) => ({ ...f, time_slot: s.time }))}
                      className={`border border-primary px-2 py-3 text-sm font-bold uppercase tracking-[0.05em] transition-colors duration-300 ${
                        form.time_slot === s.time
                          ? "bg-primary text-ink"
                          : s.taken
                            ? "cursor-not-allowed border-ink/20 bg-ink/5 text-ink/30 line-through"
                            : "bg-cream hover:bg-primary"
                      }`}
                    >
                      {s.time}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {error && <p className="meta-label text-primary">{error}</p>}
            <button type="submit" className="btn self-start" disabled={status === "sending" || !form.time_slot}>
              {status === "sending" ? "Booking…" : "Confirm booking"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
