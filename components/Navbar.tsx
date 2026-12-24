"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import LanguageToggle from "./LanguageToggle";
import { useT } from "@/lib/i18n";
import { Menu, X, Home, Info, Flame, Video, Heart, Phone, CalendarDays } from "lucide-react";

const LINKS = [
  { key: "nav.home", href: "/", icon: Home },
  { key: "nav.about", href: "/about", icon: Info },
  { key: "nav.mahaYagya", href: "/maha-yagya", icon: Flame },
  { key: "nav.events", href: "/events", icon: CalendarDays },
  { key: "nav.videos", href: "/videos", icon: Video },
] as const;

export default function Navbar() {
  const tr = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (open) return;
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-md backdrop-blur-md"
          : "bg-linear-to-b from-black/50 via-black/20 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-330 items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <img
            src="/assets/logo-160.webp"
            alt={tr("brand.logoAlt")}
            width={48}
            height={48}
            className="h-11 w-11 flex-none rounded-full shadow-md sm:h-12 sm:w-12"
          />
          <span
            className={`font-heading text-base font-semibold leading-tight transition-colors sm:text-2xl ${
              scrolled ? "text-saffron-800" : "text-gold-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]"
            }`}
          >
            {tr("brand.name")}
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                className={`group relative font-body text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-saffron-800/90 hover:text-saffron-600"
                    : "text-gold-100/90 hover:text-gold-50 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
                }`}
              >
                {tr(link.key)}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-full ${
                    scrolled ? "bg-saffron-600" : "bg-gold-100"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-none items-center gap-2 sm:gap-3">
          <LanguageToggle scrolled={scrolled} />
          <Link
            href="/donate"
            className="donate-pulse inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-3.5 py-2 font-body text-xs font-semibold text-white shadow-lg ring-2 ring-gold-300/70 transition-transform hover:scale-105 sm:px-6 sm:py-2.5 sm:text-sm"
          >
            <Heart size={15} className="fill-white" />
            {tr("nav.donate")}
          </Link>

          <button
            type="button"
            className={`relative z-10 md:hidden ${scrolled ? "text-saffron-800" : "text-gold-100"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={tr("nav.menu")}
            aria-expanded={open}
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>
    </header>

      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-[82%] max-w-xs flex-col text-saffron-100 shadow-2xl transition-transform duration-300 ease-out will-change-transform md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% -10%, #9a3312 0%, #7c2d12 35%, #3a1508 75%, #2a1006 100%)",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <div className="flex items-center gap-2">
            <img
              src="/assets/logo-160.webp"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full"
            />
            <span className="font-heading text-lg font-semibold leading-tight text-gold-100">
              {tr("brand.name")}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={tr("nav.closeMenu")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gold-100"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1 px-4">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 rounded-xl px-3 py-3 font-body text-base text-gold-100/90 transition-colors hover:bg-white/10 hover:text-gold-50"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 text-saffron-300 transition-colors group-hover:bg-saffron-600 group-hover:text-white">
                <link.icon size={16} />
              </span>
              {tr(link.key)}
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-4 px-6 pb-8">
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="donate-pulse flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-6 py-3.5 font-body text-sm font-semibold text-white shadow-lg ring-2 ring-gold-300/70"
          >
            <Heart size={16} className="fill-white" />
            {tr("nav.donate")}
          </Link>
          <a
            href="tel:+919415818661"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-body text-sm font-medium text-saffron-200/90 transition-colors hover:bg-white/10"
          >
            <Phone size={14} />
            +91 94158 18661
          </a>
        </div>
      </div>
    </>
  );
}
