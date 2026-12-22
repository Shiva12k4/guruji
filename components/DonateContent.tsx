"use client";

import { BadgeCheck, FileText, Heart, Phone, Send, Wallet } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import BankDetailsCard from "@/components/BankDetailsCard";
import UpiCard from "@/components/UpiCard";
import { useT } from "@/lib/i18n";

const STEPS = [
  { icon: Wallet, title: "donate.s1t", text: "donate.step1" },
  { icon: Send, title: "donate.s2t", text: "donate.step2" },
  { icon: FileText, title: "donate.s3t", text: "donate.step3" },
] as const;

export default function DonateContent() {
  const tr = useT();

  return (
    <main>
      <Navbar />

      <section
        className="relative w-full overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40"
        style={{
          background:
            "linear-gradient(to bottom, #7c2d12 0%, #4a2c14 55%, #2a1408 100%)",
        }}
      >
        <img
          src="/assets/bg-temple-clouds.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <Container className="relative">
          <div className="fade-up text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-200/30 bg-white/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-100 backdrop-blur-sm">
              <Heart size={13} className="fill-gold-200 text-gold-200" />
              {tr("donate.eyebrow")}
              <span className="h-3 w-px bg-gold-200/40" />
              <BadgeCheck size={13} />
              {tr("donate.badge80g")}
            </span>
            <h1 className="mt-5 font-heading text-4xl font-semibold text-gold-100 md:text-6xl">
              {tr("donate.title")}
            </h1>
            <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-16 bg-linear-to-r from-transparent to-gold-300" />
              <span className="text-gold-300">&#10048;</span>
              <span className="h-px w-16 bg-linear-to-l from-transparent to-gold-300" />
            </div>
            <p className="mx-auto mt-4 max-w-xl font-body text-base text-saffron-100/90 md:text-lg">
              {tr("donate.sub")}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            <UpiCard />
            <BankDetailsCard />
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <h2 className="fade-up text-center font-heading text-3xl font-semibold text-gold-100 md:text-4xl" style={{ "--d": "0.25s" } as React.CSSProperties}>
              {tr("donate.howTo")}
            </h2>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="fade-up relative rounded-2xl border border-gold-200/25 bg-white/10 p-5 backdrop-blur-sm"
                  style={{ "--d": `${0.3 + i * 0.1}s` } as React.CSSProperties}
                >
                  <span className="absolute -top-3 left-5 flex h-7 w-7 items-center justify-center rounded-full bg-saffron-600 font-body text-sm font-bold text-white shadow ring-2 ring-gold-200/60">
                    {i + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100/15 text-gold-100">
                    <step.icon size={20} />
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-gold-100">
                    {tr(step.title)}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-saffron-100/85">
                    {tr(step.text)}
                  </p>
                </li>
              ))}
            </ol>

            <div className="fade-up mt-10 flex flex-col items-center gap-3 text-center" style={{ "--d": "0.6s" } as React.CSSProperties}>
              <p className="font-body text-sm text-saffron-100/85">{tr("donate.help")}</p>
              <a
                href="tel:+919415818661"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-saffron-800 shadow-lg transition-transform hover:scale-105"
              >
                <Phone size={15} />
                +91 94158 18661
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
