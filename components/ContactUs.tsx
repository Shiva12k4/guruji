"use client";

import { useState } from "react";
import { MapPin, Phone, Check } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";
import type { Key } from "@/lib/translations";

export default function ContactUs() {
  const tr = useT();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });
      if (res.status === 429) throw new Error("contact.errRate");
      if (res.status === 400) throw new Error("contact.errInvalid");
      if (!res.ok) throw new Error("contact.errServer");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error && err.message.startsWith("contact.") ? err.message : "contact.errServer");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-linear-to-b from-gold-50 via-saffron-50/40 to-white py-7 md:py-10">
      <Container>
        <div className="text-center">
          <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-saffron-100 font-heading text-lg text-saffron-600">
            &#2384;
          </span>
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
            {tr("contact.eyebrow")}
          </span>
          <h2 className="mt-1 font-heading text-3xl md:text-5xl font-semibold text-saffron-800">
            {tr("contact.heading")}
          </h2>
          <p className="mx-auto mt-2 max-w-md font-body text-saffron-700/80">
            {tr("contact.sub")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="relative overflow-hidden rounded-2xl bg-saffron-600 p-8 text-white lg:col-span-2">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-white/10" />

            <h3 className="font-heading text-2xl font-semibold">
              {tr("contact.infoTitle")}
            </h3>
            <p className="mt-3 font-body text-sm text-saffron-50/90">
              {tr("contact.infoText")}
            </p>

            <ul className="mt-8 space-y-5 font-body text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/15">
                  <MapPin size={16} />
                </span>
                <span className="pt-1.5">
                  {tr("addr.full1")}
                  <br />
                  {tr("addr.full2")}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/15">
                  <Phone size={16} />
                </span>
                <span>+91 94158 18661</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-gold-200 bg-saffron-50/40 p-6 shadow-sm sm:p-8 lg:col-span-3">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron-100 text-saffron-600">
                  <Check size={26} />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-saffron-800">
                  {tr("contact.thanks")}
                </h3>
                <p className="mt-2 font-body text-sm text-saffron-700/80">
                  {tr("contact.thanksText")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                      {tr("contact.name")}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      maxLength={100}
                      placeholder={tr("contact.namePh")}
                      className="mt-2 w-full rounded-xl border border-gold-200 bg-white px-4 py-3 font-body text-sm text-saffron-900 placeholder:text-saffron-400 outline-none transition-colors focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                      {tr("contact.email")}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      maxLength={150}
                      placeholder="aap@example.com"
                      className="mt-2 w-full rounded-xl border border-gold-200 bg-white px-4 py-3 font-body text-sm text-saffron-900 placeholder:text-saffron-400 outline-none transition-colors focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                      {tr("contact.phone")}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      maxLength={30}
                      placeholder="+91 00000 00000"
                      className="mt-2 w-full rounded-xl border border-gold-200 bg-white px-4 py-3 font-body text-sm text-saffron-900 placeholder:text-saffron-400 outline-none transition-colors focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                      {tr("contact.subject")}
                    </label>
                    <input
                      type="text"
                      name="subject"
                      maxLength={150}
                      placeholder={tr("contact.subjectPh")}
                      className="mt-2 w-full rounded-xl border border-gold-200 bg-white px-4 py-3 font-body text-sm text-saffron-900 placeholder:text-saffron-400 outline-none transition-colors focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                    {tr("contact.message")}
                  </label>
                  <textarea
                    name="message"
                    required
                    maxLength={2000}
                    rows={5}
                    placeholder={tr("contact.messagePh")}
                    className="mt-2 w-full resize-none rounded-xl border border-gold-200 bg-white px-4 py-3 font-body text-sm text-saffron-900 placeholder:text-saffron-400 outline-none transition-colors focus:border-saffron-500 focus:ring-2 focus:ring-saffron-200"
                  />
                </div>

                {/* Honeypot: hidden from people, bots tend to fill it */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {error && (
                  <p role="alert" className="font-body text-sm text-red-600">
                    {tr(error as Key)}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full disabled:opacity-60 rounded-full bg-saffron-600 px-8 py-3.5 font-body text-sm font-semibold text-white shadow-md transition-colors hover:bg-saffron-700 sm:w-auto"
                >
                  {sending ? tr("contact.sending") : tr("contact.send")}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
