"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "./Container";

const PHOTOS = [
  { n: 51, alt: "Guru Purnima Mahotsav 10 July 2025 - Shri Ram Maruti Dham Ashram" },
  { n: 68, alt: "Bhajan-kirtan aur sangat" },
  { n: 63, alt: "Bhajan-kirtan" },
  { n: 62, alt: "Bhakton ki sangat" },
  { n: 55, alt: "Swami ji ke saath bhakt" },
  { n: 59, alt: "Swami ji ke saath bhakt" },
  { n: 70, alt: "Guru Purnima par bhakton ke saath" },
  { n: 69, alt: "Swami ji ka aashirwad" },
  { n: 64, alt: "Swami ji ka aashirwad" },
  { n: 67, alt: "Swami ji ka aashirwad" },
  { n: 73, alt: "Swami ji ke darshan" },
  { n: 52, alt: "Mandir mein bhajan sandhya" },
  { n: 71, alt: "Prasad ki taiyari" },
  { n: 72, alt: "Bhandare ki rasoi" },
  { n: 74, alt: "Bhandara prasad" },
  { n: 77, alt: "Bhandara prasad" },
  { n: 76, alt: "Shivling" },
  { n: 61, alt: "Swami ji" },
  { n: 78, alt: "Shri Ram Maruti Dham Ashram" },
];

export default function GuruPurnima() {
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
            Guru Purnima Mahotsav 2025
          </h2>
          <p className="mt-2 font-body text-saffron-700/80">
            10 July 2025 &middot; Shri Ram Maruti Dham Ashram, Upasana Nagar, Kashi
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
          {PHOTOS.map((p, i) => (
            <button
              key={p.n}
              type="button"
              onClick={() => setOpen(i)}
              className="group aspect-[4/3] overflow-hidden rounded-md bg-saffron-100 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-600"
              aria-label={`Open photo: ${p.alt}`}
            >
              <img
                src={`/gurupurnima/gp-${p.n}.webp`}
                alt={p.alt}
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
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <button
            type="button"
            onClick={step(-1)}
            className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-4"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>
          <img
            src={`/gurupurnima/gp-${PHOTOS[open].n}.webp`}
            alt={PHOTOS[open].alt}
            className="max-h-[90vh] max-w-full rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={step(1)}
            className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-4"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
