"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, Heart } from "lucide-react";
import Container from "./Container";
import { TAX_80G } from "@/constants/donation";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "151", label: "Maha Yagya" },
  { value: "21", label: "Varsh (2005–2026)" },
  { value: "15+", label: "Rajya" },
];

export default function DonationCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        scale: 1.15,
        opacity: 0.8,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      if (contentRef.current) {
        const children = Array.from(contentRef.current.children);
        gsap.set(children, { y: 30, opacity: 0 });
        gsap.to(children, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="donate"
      className="relative w-full overflow-hidden py-12 md:py-16"
    >
      <img
        src="/assets/bg-temple-clouds.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(124,45,18,0.85) 0%, rgba(74,44,20,0.85) 55%, rgba(42,20,8,0.88) 100%)",
        }}
      />

      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[60%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,247,214,0.55) 0%, rgba(255,200,110,0.25) 55%, rgba(255,200,110,0) 75%)",
        }}
      />

      <Container className="relative text-center">
        <div ref={contentRef}>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-gold-100">
            Seva Mein Sahyog Dein
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-body text-base text-saffron-100/90">
            Aapka daan Hanuman bhakti, satsang aur seva karyon ko aage badhane
            mein madad karta hai.
          </p>

          <div className="mx-auto mt-8 flex w-full max-w-md flex-row justify-between gap-2 border-y border-gold-200/20 py-5 sm:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-1 flex-col items-center">
                <span className="font-body text-xl font-bold text-gold-100 sm:text-2xl">
                  {stat.value}
                </span>
                <span className="mt-1 font-body text-[11px] leading-tight text-saffron-100/70 sm:text-xs">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Link
              href="/donate"
              className="donate-pulse inline-flex items-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-10 py-4 font-body text-base font-semibold text-white shadow-xl ring-2 ring-gold-300/70 transition-transform duration-300 hover:scale-105"
            >
              <Heart size={18} className="fill-white" />
              Donate Now
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-3 py-1 font-body text-xs font-semibold text-saffron-800">
              <BadgeCheck size={14} />
              {TAX_80G.label}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
