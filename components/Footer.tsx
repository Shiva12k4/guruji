"use client";

import Link from "next/link";
import { MapPin, Phone, ArrowRight, Heart } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";

const LINKS = [
  { key: "nav.about", href: "/about" },
  { key: "nav.mahaYagya", href: "/maha-yagya" },
  { key: "nav.events", href: "/events" },
  { key: "donate.eyebrow", href: "/donate" },
  { key: "nav.videos", href: "/videos" },
  { key: "footer.gallery", href: "/#gallery" },
] as const;

export default function Footer() {
  const tr = useT();
  return (
    <footer
      className="relative overflow-hidden text-saffron-100"
      style={{
        background:
          "radial-gradient(circle at 50% -10%, #9a3312 0%, #7c2d12 35%, #3a1508 75%, #2a1006 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-300 to-transparent"
      />

      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/logo-160.webp"
                alt={tr("brand.logoAlt")}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full shadow-md"
              />
              <h3 className="font-heading text-xl font-semibold text-gold-100">
                {tr("brand.name")}
              </h3>
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed text-saffron-200/80">
              {tr("footer.tagline")}
            </p>
            <Link
              href="/donate"
              className="donate-pulse mt-5 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-6 py-2.5 font-body text-sm font-semibold text-white shadow-lg ring-2 ring-gold-300/70 transition-transform hover:scale-105"
            >
              <Heart size={15} className="fill-white" />
              {tr("nav.donate")}
            </Link>
          </div>

          <div>
            <h4 className="font-heading text-lg text-gold-200">{tr("footer.quickLinks")}</h4>
            <ul className="mt-4 space-y-3 font-body text-sm text-saffron-200/80">
              {LINKS.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-gold-100"
                  >
                    <ArrowRight
                      size={14}
                      className="text-saffron-400 transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {tr(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg text-gold-200">{tr("footer.connect")}</h4>
            <ul className="mt-4 space-y-4 font-body text-sm text-saffron-200/80">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white/10 text-gold-200">
                  <MapPin size={14} />
                </span>
                <span className="pt-1">
                  {tr("addr.line1")}
                  <br />
                  {tr("addr.line2")}
                </span>
              </li>
              <li>
                <a
                  href="tel:+919415818661"
                  className="flex items-center gap-3 transition-colors hover:text-gold-100"
                >
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white/10 text-gold-200">
                    <Phone size={14} />
                  </span>
                  +91 94158 18661
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6 text-center font-body text-xs text-saffron-300/70">
        {tr("footer.copyright", { year: new Date().getFullYear() })}
      </div>
    </footer>
  );
}
