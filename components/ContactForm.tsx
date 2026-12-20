"use client";
import Link from "next/link";

import { FormEvent, useState } from "react";

const translations = {
  de: {
    title: "Kontakt",
    intro: "Du möchtest uns etwas mitteilen oder hast eine Anfrage? Schreib uns einfach über das Kontaktformular.",
    emailLink: "Direkt per E-Mail",
    name: "Name (freiwillig)",
    email: "E-Mail-Adresse (Pflichtfeld)",
    message: "Nachricht (Pflichtfeld)",
    privacyIntro: "Mit dem Absenden werden die von dir eingegebenen Daten zur Bearbeitung deiner Anfrage verarbeitet. Weitere Informationen findest du in unserer ",
    privacyLabel: "Datenschutzerklärung",
    privacyPath: "/datenschutz",
    sending: "Wird gesendet...",
    send: "Nachricht senden",
    success: "Deine Nachricht wurde erfolgreich gesendet.",
    failure: "Der Versand konnte nicht bestätigt werden. Dein Text ist noch da. Schreib uns direkt per E-Mail.",
  },
  en: {
    title: "Contact",
    intro: "Have a question or something you would like to share? Send us a message using the contact form.",
    emailLink: "Email us directly",
    name: "Name (optional)",
    email: "Email address (required)",
    message: "Message (required)",
    privacyIntro: "When you submit this form, the information you provide is processed to handle your enquiry. For further information, see our ",
    privacyLabel: "Privacy Policy",
    privacyPath: "/en/privacy",
    sending: "Sending...",
    send: "Send message",
    success: "Your message has been sent successfully.",
    failure: "We couldn’t confirm delivery. Your message is still here. Please email us directly.",
  },
};

const englishErrors: Record<number, string> = {
  400: "Please check your email address and message.",
  403: "This request is not allowed. Please reload the page and try again.",
  413: "Your message is too large. Please shorten it and try again.",
  429: "Too many requests. Please try again later or email us directly.",
};

export default function ContactForm({ locale = "de" }: { locale?: "de" | "en" }) {
  const copy = translations[locale];
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result?.success !== true) {
        setStatus("error");
        setErrorMessage(
          response.status >= 500 ? copy.failure :
          locale === "en" ? englishErrors[response.status] || copy.failure : result.error || copy.failure,
        );
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(copy.failure);
    }
  }

  return (
    <main id="content" lang={locale} className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-3 text-3xl font-bold">{copy.title}</h1>

        <p className="mb-8 text-neutral-300">
          {copy.intro}
        </p>

        <p className="mb-5 text-sm text-neutral-300">
          {copy.emailLink} · <a className="underline hover:text-emerald-400" href="mailto:business@arbusaproductions.com">business@arbusaproductions.com</a>
        </p>
        <form method="post" action="/api/contact" aria-busy={status === "sending"} onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              {copy.name}
            </label>

            <input
              id="name"
              name="name"
              type="text"
              maxLength={100}
              autoComplete="name"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-emerald-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              {copy.email}
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-emerald-400"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-medium">
              {copy.message}
            </label>

            <textarea
              id="message"
              name="message"
              required
              maxLength={5000}
              rows={8}
              className="w-full resize-y rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-emerald-400"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-[9999px] -top-[9999px]"
          >
            <label htmlFor="website">Website</label>

            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <p className="text-sm text-neutral-400">
            {copy.privacyIntro}
            <Link prefetch={false} href={copy.privacyPath} className="underline hover:text-emerald-400">
              {copy.privacyLabel}
            </Link>
            .
          </p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-white px-5 py-3 font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "sending" ? copy.sending : copy.send}
          </button>

          <div aria-live="polite" aria-atomic="true">
          {status === "success" && (
            <p className="rounded-lg border border-emerald-700 bg-emerald-950/40 p-4">
              {copy.success}
            </p>
          )}

          {status === "error" && (
            <p className="rounded-lg border border-red-700 bg-red-950/40 p-4">
              {errorMessage}{" "}
              <a className="underline" href="mailto:business@arbusaproductions.com">business@arbusaproductions.com</a>
            </p>
          )}
          </div>
        </form>
      </div>
    </main>
  );
}
