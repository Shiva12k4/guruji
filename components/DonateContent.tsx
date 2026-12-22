"use client";

import { Heart, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import BankDetailsCard from "@/components/BankDetailsCard";
import UpiCard from "@/components/UpiCard";
import { useT } from "@/lib/i18n";

const STEPS = ["donate.step1", "donate.step2", "donate.step3"] as const;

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
          <div className="text-center">
            <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-200/90">
              <Heart size={14} className="fill-gold-200" />
              {tr("donate.eyebrow")}
            </span>
            <h1 className="mt-3 font-heading text-4xl font-semibold text-gold-100 md:text-6xl">
              {tr("donate.title")}
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-body text-base text-saffron-100/90 md:text-lg">
              {tr("donate.sub")}
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
            <div className="flex flex-col gap-6">
              <UpiCard />
              <BankDetailsCard />
            </div>

            <div className="rounded-2xl border border-gold-200/25 bg-white/10 p-6 text-left backdrop-blur-sm">
              <h2 className="font-heading text-2xl font-semibold text-gold-100">
                {tr("donate.howTo")}
              </h2>
              <ol className="mt-5 space-y-4 font-body text-sm text-saffron-100/90">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-saffron-600 font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{tr(step)}</span>
                  </li>
                ))}
              </ol>

              <a
                href="tel:+919415818661"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-semibold text-saffron-800 shadow-md transition-transform hover:scale-105"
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
