"use client";

import type { FormEvent } from "react";
import { site } from "@/lib/site";

// Simple, backend-free contact form: it opens the visitor's email app with
// the message pre-filled. Swap for a form service or API route later if needed.
export function ContactForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = encodeURIComponent(`Hello from ${name || "sonudiaries.com"}`);
    const body = encodeURIComponent(`${data.get("message") ?? ""}\n\n${name}\n${data.get("email") ?? ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const field =
    "mt-2 w-full border-b border-ink/30 bg-transparent py-3 text-base outline-none transition-colors focus:border-ink";

  return (
    <form onSubmit={onSubmit} className="space-y-8" aria-label="Contact form">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow">Message</span>
        <textarea name="message" required rows={6} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          className="bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition-opacity hover:opacity-85"
        >
          Send message →
        </button>
        <p className="text-sm text-stone">Opens your email app with the message ready to send.</p>
      </div>
    </form>
  );
}
