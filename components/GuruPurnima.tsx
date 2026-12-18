"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";

const PHOTOS = [
  { n: 51, alt: { en: "Guru Purnima Mahotsav 10 July 2025 - Shri Ram Maruti Dham Ashram", hi: "गुरु पूर्णिमा महोत्सव 10 जुलाई 2025 - श्री राम मारुति धाम आश्रम" } },
  { n: 68, alt: { en: "Bhajan-kirtan with the gathering", hi: "भजन-कीर्तन और संगत" } },
  { n: 63, alt: { en: "Bhajan-kirtan", hi: "भजन-कीर्तन" } },
  { n: 62, alt: { en: "Devotees gathered together", hi: "भक्तों की संगत" } },
  { n: 55, alt: { en: "Devotees with Swami Ji", hi: "स्वामी जी के साथ भक्त" } },
  { n: 59, alt: { en: "Devotees with Swami Ji", hi: "स्वामी जी के साथ भक्त" } },
  { n: 70, alt: { en: "With devotees on Guru Purnima", hi: "गुरु पूर्णिमा पर भक्तों के साथ" } },
  { n: 69, alt: { en: "Blessings of Swami Ji", hi: "स्वामी जी का आशीर्वाद" } },
  { n: 64, alt: { en: "Blessings of Swami Ji", hi: "स्वामी जी का आशीर्वाद" } },
  { n: 67, alt: { en: "Blessings of Swami Ji", hi: "स्वामी जी का आशीर्वाद" } },
  { n: 73, alt: { en: "Darshan of Swami Ji", hi: "स्वामी जी के दर्शन" } },
  { n: 52, alt: { en: "Bhajan Sandhya in the temple", hi: "मंदिर में भजन संध्या" } },
  { n: 71, alt: { en: "Preparing the prasad", hi: "प्रसाद की तैयारी" } },
  { n: 72, alt: { en: "The bhandara kitchen", hi: "भंडारे की रसोई" } },
  { n: 74, alt: { en: "Bhandara prasad", hi: "भंडारा प्रसाद" } },
  { n: 77, alt: { en: "Bhandara prasad", hi: "भंडारा प्रसाद" } },
  { n: 76, alt: { en: "Shivling", hi: "शिवलिंग" } },
  { n: 61, alt: { en: "Swami Ji", hi: "स्वामी जी" } },
  { n: 78, alt: { en: "Shri Ram Maruti Dham Ashram", hi: "श्री राम मारुति धाम आश्रम" } },
];

export default function GuruPurnima() {
  const tr = useT();
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % PHOTOS.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const step = (d: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpen((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length));
  };

  return (
    <section id="guru-purnima" className="w-full bg-white py-10 md:py-14">
      <Container>
        <div className="text-center">
          <h2 className="font-heading text-3xl font-semibold text-saffron-800 md:text-5xl">
            {tr("gp.heading")}
          </h2>
          <p className="mt-2 font-body text-saffron-700/80">
            {tr("gp.sub")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
          {PHOTOS.map((p, i) => (
            <button
              key={p.n}
              type="button"
              onClick={() => setOpen(i)}
              className="group aspect-[4/3] overflow-hidden rounded-md bg-saffron-100 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-600"
              aria-label={tr("lightbox.openPhoto", { title: tr(p.alt) })}
            >
              <img
                src={`/gurupurnima/gp-${p.n}.webp`}
                alt={tr(p.alt)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </Container>

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label={tr("lightbox.close")}
          >
            <X size={24} />
          </button>
          <button
            type="button"
            onClick={step(-1)}
            className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-4"
            aria-label={tr("lightbox.prev")}
          >
            <ChevronLeft size={28} />
          </button>
          <img
            src={`/gurupurnima/gp-${PHOTOS[open].n}.webp`}
            alt={tr(PHOTOS[open].alt)}
            className="max-h-[90vh] max-w-full rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={step(1)}
            className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-4"
            aria-label={tr("lightbox.next")}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
