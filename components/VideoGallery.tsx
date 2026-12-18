"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";
import { VIDEOS } from "@/constants/videos";

export default function VideoGallery() {
  const tr = useT();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="w-full bg-saffron-50 pb-14 pt-28 md:pb-20 md:pt-32">
      <Container>
        <div className="text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
            {tr("media.eyebrow")}
          </span>
          <h1 className="mt-1 font-heading text-3xl font-semibold text-saffron-800 md:text-5xl">
            {tr("videos.heading")}
          </h1>
          <p className="mx-auto mt-2 max-w-md font-body text-saffron-700/80">
            {tr("videos.pageSub")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {VIDEOS.map((v) => (
            <button
              key={v.src}
              type="button"
              onClick={() => setActive(v.src)}
              className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-600"
              aria-label={tr("videos.play", { title: tr(v.title) })}
            >
              <div className="relative aspect-9/16 overflow-hidden rounded-2xl border border-gold-200 bg-black shadow-md transition-shadow group-hover:shadow-xl">
                {/* #t=0.1 makes the browser show a still first frame without autoplaying */}
                <video
                  src={`${v.src}#t=0.1`}
                  preload="metadata"
                  muted
                  playsInline
                  className={`h-full w-full ${v.fit === "contain" ? "object-contain" : "object-cover"}`}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-saffron-700 shadow-lg">
                    <Play size={22} className="ml-0.5" fill="currentColor" />
                  </span>
                </div>
              </div>
              <p className="mt-2 text-center font-body text-sm font-medium text-saffron-800 group-hover:text-saffron-600">
                {tr(v.title)}
              </p>
            </button>
          ))}
        </div>
      </Container>

      {active && (
        <div
          className="fixed inset-0 z-100 grid place-items-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label={tr("videos.close")}
            className="fixed right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X size={22} />
          </button>
          <video
            key={active}
            src={active}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="mx-auto block max-h-[85vh] w-auto max-w-full rounded-lg"
          />
        </div>
      )}
    </section>
  );
}
