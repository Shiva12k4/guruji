"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Container from "../Container";

const CLIPS = [
  { n: 28, title: "देवराहा बाबा की स्मृति में 151 यज्ञ का संकल्प" },
  { n: 8, title: "श्री मारुति महायज्ञ में उमड़ी भक्तों की अपार भीड़" },
  { n: 24, title: "शहर में निकली कलश यात्रा" },
  { n: 22, title: "श्री मारुति महायज्ञ में लगा श्रद्धालुओं का तांता" },
  { n: 12, title: "श्री हनुमत कृपा से होगा जन-जन का कल्याण" },
  { n: 2, title: "श्री मारुति महायज्ञ का आयोजन" },
  { n: 30, title: "108वां श्री मारुति महायज्ञ, वाड्रफनगर" },
  { n: 21, title: "भैरो बाबा के बगीचे में मारुति यज्ञ" },
  { n: 15, title: "बड़े भाग्य से मिलता है मनुष्य तन : जगदीशदास" },
  { n: 40, title: "श्री मारुति महायज्ञ आयोजन हेतु तैयारी शुरू" },
  { n: 38, title: "116वां मारुति महायज्ञ, राम-जानकी मंदिर" },
];

export default function PressCoverage() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % CLIPS.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + CLIPS.length) % CLIPS.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="in-the-news" className="w-full bg-saffron-50 py-10 md:py-14">
      <Container>
        <div className="text-center">
          <h2 className="font-heading text-3xl font-semibold text-saffron-800 md:text-5xl">
            In the News
          </h2>
          <p className="mt-2 font-body text-saffron-700/80">
            Akhbaaron mein Shri Maruti Mahayagya ki jhalak
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {CLIPS.map((c, i) => (
            <button
              key={c.n}
              type="button"
              onClick={() => setOpen(i)}
              className="group overflow-hidden rounded-md bg-white text-left shadow-sm transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-600"
              aria-label={`Open: ${c.title}`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-saffron-100">
                <img
                  src={`/press/press-${c.n}.webp`}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="line-clamp-2 p-2.5 font-body text-xs font-medium text-saffron-900 sm:text-sm">
                {c.title}
              </p>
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
          <img
            src={`/press/press-${CLIPS[open].n}.webp`}
            alt={CLIPS[open].title}
            className="max-h-[90vh] max-w-full rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
