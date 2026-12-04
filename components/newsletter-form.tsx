"use client";

import { useId, useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

type Props = {
  tone?: "light" | "dark";
  source?: string; // where the signup happened, sent to the API for tagging
};

export function NewsletterForm({ tone = "light", source = "website" }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const inputId = useId();
  const messageId = useId();
  const dark = tone === "dark";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          company: data.get("company"), // honeypot
          source,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(json.message ?? "Something went wrong.");
      setStatus("success");
      setMessage(json.message ?? "Thank you, you're on the list.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div
        className={`flex flex-col gap-3 sm:flex-row sm:gap-0 sm:border-b ${
          dark ? "sm:border-paper/40" : "sm:border-ink/30"
        }`}
      >
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-describedby={messageId}
          aria-invalid={status === "error" || undefined}
          className={`min-w-0 flex-1 border-b bg-transparent py-3 text-base outline-none sm:border-0 ${
            dark
              ? "border-paper/40 text-paper placeholder:text-paper/50"
              : "border-ink/30 text-ink placeholder:text-stone/70"
          }`}
        />
        {/* Honeypot: hidden from people, often filled by bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`py-3 text-sm font-medium tracking-wide transition-opacity disabled:opacity-50 sm:pl-6 ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {status === "loading" ? "Subscribing…" : "Subscribe →"}
        </button>
      </div>
      <p
        id={messageId}
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${
          status === "error" ? (dark ? "text-sand" : "text-red-800") : dark ? "text-paper/70" : "text-stone"
        }`}
      >
        {message}
      </p>
    </form>
  );
}
