"use client";

import Link from "next/link";
import { CalendarDays, Flame, Heart, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { EVENTS } from "@/constants/events";
import { useT } from "@/lib/i18n";

export default function EventsContent() {
  const tr = useT();

  const info = [
    { icon: CalendarDays, label: "ev.datesLabel", value: tr("ev.datesValue") },
    { icon: MapPin, label: "ev.campLabel", value: tr("ev.campValue") },
  ] as const;

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="relative w-full overflow-hidden pb-14 pt-32 text-center md:pb-20 md:pt-40"
        style={{ background: "linear-gradient(to bottom, #7c2d12 0%, #4a2c14 60%, #2a1408 100%)" }}
      >
        <img
          src="/assets/real-yatra-procession.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <Container className="relative">
          <span className="fade-up inline-flex items-center gap-2 rounded-full border border-gold-200/30 bg-white/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-100 backdrop-blur-sm">
            <CalendarDays size={13} />
            {tr("ev.eyebrow")}
          </span>
          <h1 className="fade-up mt-5 font-heading text-4xl font-semibold text-gold-100 md:text-6xl" style={{ "--d": "0.05s" } as React.CSSProperties}>
            {tr("ev.title")}
          </h1>
          <p className="fade-up mt-3 font-body text-base font-medium text-gold-200 md:text-lg" style={{ "--d": "0.1s" } as React.CSSProperties}>
            {tr("ev.sub")}
          </p>
          <p className="fade-up mx-auto mt-4 max-w-2xl font-body text-base text-saffron-100/90" style={{ "--d": "0.15s" } as React.CSSProperties}>
            {tr("ev.invite")}
          </p>
        </Container>
      </section>

      {/* Info cards */}
      <section className="relative -mt-8 pb-4">
        <Container>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            {info.map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gold-300/50">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-saffron-600 text-white">
                  <item.icon size={20} />
                </span>
                <div>
                  <p className="font-body text-xs font-semibold uppercase text-saffron-500">{tr(item.label)}</p>
                  <p className="mt-0.5 font-body text-sm font-semibold leading-snug text-saffron-900">{item.value}</p>
                </div>
              </div>
            ))}
            <a
              href="tel:+919415818661"
              className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gold-300/50 transition-transform hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-saffron-600 text-white">
                <Phone size={20} />
              </span>
              <div>
                <p className="font-body text-xs font-semibold uppercase text-saffron-500">{tr("ev.callLabel")}</p>
                <p className="mt-0.5 font-body text-sm font-semibold text-saffron-900">+91 94158 18661</p>
              </div>
            </a>
          </div>
        </Container>
      </section>

      {/* Snan dates */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-semibold text-saffron-800 md:text-4xl">
                {tr("ev.snanTitle")}
              </h2>
              <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gold-400" />
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {EVENTS.map((e, i) => (
                <li
                  key={`${e.month.en}-${e.day}`}
                  className={`group flex items-center gap-4 rounded-2xl border border-gold-200 bg-gold-50/60 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-saffron-300 hover:shadow-lg ${
                    i === EVENTS.length - 1 && EVENTS.length % 2 === 1 ? "md:col-span-2 md:mx-auto md:w-1/2" : ""
                  }`}
                >
                  <span className="flex h-20 w-20 flex-none flex-col items-center justify-center rounded-2xl bg-linear-to-br from-saffron-700 to-saffron-500 text-white shadow-md">
                    <span className="font-heading text-3xl font-semibold leading-none lining-nums">{e.day}</span>
                    <span className="mt-1 font-body text-[11px] font-semibold uppercase tracking-wide">{tr(e.month)}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-xl font-semibold leading-snug text-saffron-900">
                      {tr(e.title)}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 font-body text-xs text-saffron-700/80">
                      <MapPin size={12} className="flex-none" />
                      {tr(e.city)} &middot; {e.year}
                    </p>
                    <p className="mt-0.5 font-body text-xs text-saffron-700/70">{tr(e.venue)}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-3xl bg-linear-to-br from-saffron-800 to-saffron-600 p-7 text-center text-white shadow-xl md:p-10">
              <h3 className="flex items-center justify-center gap-2 font-heading text-2xl font-semibold text-gold-100 md:text-3xl">
                <Flame size={24} />
                {tr("ev.yagyaTitle")}
              </h3>
              <p className="mx-auto mt-3 max-w-2xl font-body text-sm leading-relaxed text-saffron-50/90 md:text-base">
                {tr("ev.yagyaText")}
              </p>
              <Link
                href="/donate"
                className="donate-pulse mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-body text-sm font-semibold text-saffron-800 shadow-lg ring-2 ring-gold-300/70 transition-transform hover:scale-105"
              >
                <Heart size={16} className="fill-saffron-600 text-saffron-600" />
                {tr("nav.donate")}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
