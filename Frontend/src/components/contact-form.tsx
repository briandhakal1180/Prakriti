"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8001";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full border border-primary bg-cream px-5 py-5 outline-none transition-colors duration-300 placeholder:text-ink focus:bg-sand";
  const label = "mb-2 block font-medium";

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div>
        <label htmlFor="cf-name" className={label}>
          Your name
        </label>
        <input id="cf-name" name="name" required maxLength={400} className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          Your email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          maxLength={400}
          autoComplete="email"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-subject" className={label}>
          Subject
        </label>
        <input id="cf-subject" name="subject" required maxLength={400} className={field} />
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>
          Your message (optional)
        </label>
        <textarea id="cf-message" name="message" rows={10} maxLength={2000} className={field} />
      </div>
      <button type="submit" className="btn self-start" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
      {status === "sent" && (
        <p className="meta-label text-primary">Merci! Your message has been received.</p>
      )}
      {status === "error" && (
        <p className="meta-label">Something went wrong — please try again.</p>
      )}
    </form>
  );
}
