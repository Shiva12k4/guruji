"use client";

import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { useT } from "@/lib/i18n";

const STATS = [
  { value: "151", label: "stats.yagya" },
  { value: "21", label: "stats.years" },
  { value: "15+", label: "stats.states" },
] as const;

const WORK = [
  { icon: Flame, n: 1, href: "/maha-yagya" },
  { icon: Sparkles, n: 2, href: "/videos" },
  { icon: UtensilsCrossed, n: 3, href: "/videos" },
  { icon: Users, n: 4, href: "/#guru-purnima" },
] as const;

const PHOTOS = [
  { src: "/assets/real-yagya-havan.webp", alt: "about.photo1" },
  { src: "/assets/real-yatra-procession.webp", alt: "about.photo2" },
  { src: "/assets/real-hanuman-mandir.webp", alt: "about.photo3" },
  { src: "/assets/real-durga-devi.webp", alt: "about.photo4" },
] as const;

export default function AboutContent() {
  const tr = useT();
  const swami = tr("brand.swami");

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[55vh] w-full items-end overflow-hidden bg-saffron-950 md:min-h-[65vh]">
        <img
          src="/assets/ashram-night.webp"
          alt={tr("ashram.alt")}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,10,4,0.6) 0%, rgba(26,10,4,0.4) 40%, rgba(26,10,4,0.9) 100%)",
          }}
        />
        <Container className="relative z-10 w-full pb-12 pt-32 text-center md:pb-16">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-200/90">
            {tr("about.eyebrow")}
          </span>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-gold-100 drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)] md:text-6xl">
            {tr("brand.name")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-saffron-100/90 md:text-lg">
            {tr("about.heroSub")}
          </p>
        </Container>
      </section>

      {/* Swami ji */}
      <section id="swami-ji" className="scroll-mt-24 bg-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full border-4 border-white shadow-xl lg:max-w-none">
                <img
                  src="/assets/guruji-portrait.webp"
                  alt={swami}
                  className="h-full w-full object-cover object-[center_25%]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
                {tr("saints.eyebrow")}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-saffron-900 md:text-5xl">
                {swami}
              </h2>
              <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-saffron-700/90">
                <p>{tr("swami.a")}</p>
                <p>{tr("swami.b")}</p>
                <p>{tr("swami.c")}</p>
              </div>

              <figure className="mt-6 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
                <blockquote className="font-heading text-lg italic leading-relaxed text-saffron-800">
                  {tr("saints.quote2")}
                </blockquote>
                <figcaption className="mt-2 font-body text-xs text-saffron-500">
                  &mdash; {swami}
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section
        className="py-10"
        style={{
          background:
            "linear-gradient(to bottom, #8a4a1f 0%, #6b3316 45%, #4a2c14 100%)",
        }}
      >
        <Container>
          <div className="mx-auto flex max-w-2xl flex-row justify-between gap-2 sm:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-1 flex-col items-center text-center">
                <span className="font-body text-3xl font-bold text-gold-100 sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-1 font-body text-xs leading-tight text-saffron-100/80 sm:text-sm">
                  {tr(stat.label)}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Devraha Baba */}
      <section id="devraha-baba" className="scroll-mt-24 bg-saffron-50/60 py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="relative mx-auto w-full max-w-xs lg:order-2 lg:col-span-4 lg:max-w-none">
              <img
                src="/assets/baba-bg.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] max-w-none object-contain opacity-50"
              />
              <div
                className="relative aspect-4/5 w-full overflow-hidden shadow-lg"
                style={{ borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%" }}
              >
                <img
                  src="/assets/homepage-devara.webp"
                  alt={tr("devraha.alt")}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="lg:order-1 lg:col-span-8">
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
                {tr("about.parampara")}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-saffron-900 md:text-5xl">
                {tr("devraha.name")}
              </h2>
              <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-saffron-700/90">
                <p>{tr("devraha.p1")}</p>
                <p>{tr("devraha.p2")}</p>
                <p>{tr("devraha.p3")}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="text-center">
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
              {tr("about.workEyebrow")}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-saffron-800 md:text-5xl">
              {tr("about.workHeading")}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WORK.map((item) => (
              <div
                key={item.n}
                className="flex flex-col rounded-2xl border border-gold-200 bg-gold-50/50 p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-saffron-600 text-white">
                  <item.icon size={20} />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-saffron-900">
                  {tr(`about.w${item.n}.title` as "about.w1.title")}
                </h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-saffron-700/90">
                  {tr(`about.w${item.n}.text` as "about.w1.text")}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-saffron-600 hover:text-saffron-800"
                >
                  {tr(`about.w${item.n}.cta` as "about.w1.cta")}
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Photos */}
      <section className="bg-saffron-50/60 pb-14 pt-4 md:pb-20">
        <Container>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {PHOTOS.map((p) => (
              <div key={p.src} className="aspect-4/5 overflow-hidden rounded-2xl shadow-md">
                <img src={p.src} alt={tr(p.alt)} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Visit + donate */}
      <section
        className="py-14 md:py-20"
        style={{
          background:
            "linear-gradient(to bottom, #7c2d12 0%, #4a2c14 55%, #2a1408 100%)",
        }}
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-gold-100 md:text-5xl">
                {tr("about.visit")}
              </h2>
              <ul className="mt-6 space-y-4 font-body text-sm text-saffron-100/90">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 text-gold-200">
                    <MapPin size={16} />
                  </span>
                  <span className="pt-1.5">
                    {tr("addr.line1")}
                    <br />
                    {tr("addr.line2")}
                  </span>
                </li>
                <li>
                  <a href="tel:+919415818661" className="flex items-center gap-3 hover:text-gold-100">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 text-gold-200">
                      <Phone size={16} />
                    </span>
                    +91 94158 18661
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gold-200/25 bg-white/10 p-7 text-center backdrop-blur-sm">
              <h3 className="font-heading text-2xl font-semibold text-gold-100">
                {tr("donate.title")}
              </h3>
              <p className="mt-2 font-body text-sm text-saffron-100/90">
                {tr("donate.sub")}
              </p>
              <Link
                href="/donate"
                className="donate-pulse mt-5 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-9 py-3.5 font-body text-base font-semibold text-white shadow-xl ring-2 ring-gold-300/70 transition-transform hover:scale-105"
              >
                <Heart size={18} className="fill-white" />
                {tr("donate.button")}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
