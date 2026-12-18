"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { User, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const AVATAR_GRADIENTS = [
  "from-saffron-500 to-gold-500",
  "from-gold-500 to-saffron-600",
  "from-saffron-600 to-gold-400",
  "from-gold-600 to-saffron-500",
  "from-saffron-500 to-gold-600",
  "from-gold-500 to-saffron-700",
];

const TESTIMONIALS = [
  {
    name: { en: "Ramesh Chandra Tiwari", hi: "रमेश चंद्र तिवारी" },
    city: { en: "Varanasi", hi: "वाराणसी" },
    quote: {
      en: "I went to the satsang of Swami Jagdish Das Ji for the first time and the peace I found there is beyond words. His blessings are felt always.",
      hi: "स्वामी जगदीश दास जी के सत्संग में पहली बार गया था और वहाँ जो शांति मिली, वह शब्दों में बयान नहीं कर सकता। उनका आशीर्वाद हमेशा महसूस होता है।",
    },
  },
  {
    name: { en: "Sunita Devi", hi: "सुनीता देवी" },
    city: { en: "Ghaziabad", hi: "गाज़ियाबाद" },
    quote: {
      en: "I got the chance to take part in the Maha Yagya, and my whole family still remembers that experience. The guidance of Swami Jagdish Das Ji is very simple and effective.",
      hi: "महायज्ञ में भाग लेने का अवसर मिला, पूरा परिवार आज भी उस अनुभव को याद करता है। स्वामी जगदीश दास जी का मार्गदर्शन बहुत ही सीधा और असरदार है।",
    },
  },
  {
    name: { en: "Anil Kumar Sharma", hi: "अनिल कुमार शर्मा" },
    city: { en: "Jaipur", hi: "जयपुर" },
    quote: {
      en: "I have been associated with Swami Jagdish Das Ji for 15 years. His teachings show the way in every difficult moment of life.",
      hi: "15 साल से स्वामी जगदीश दास जी से जुड़ा हुआ हूँ। उनकी बताई हुई बातें ज़िंदगी के हर मुश्किल पल में राह दिखाती हैं।",
    },
  },
  {
    name: { en: "Meena Rathi", hi: "मीना राठी" },
    city: { en: "Mumbai", hi: "मुंबई" },
    quote: {
      en: "Joining the Hanuman Chalisa path programme awakened a feeling that made it the most memorable day of my life. Thank you, Swami Jagdish Das Ji.",
      hi: "हनुमान चालीसा पाठ के कार्यक्रम में शामिल होकर जो भाव जागा, वह मेरे जीवन का सबसे यादगार दिन था। धन्यवाद स्वामी जगदीश दास जी।",
    },
  },
  {
    name: { en: "Vijay Prasad Yadav", hi: "विजय प्रसाद यादव" },
    city: { en: "Prayagraj", hi: "प्रयागराज" },
    quote: {
      en: "It is my good fortune to stay in the presence of Swami Jagdish Das Ji at the Magh Mela every year. His blessings are always with me.",
      hi: "माघ मेले में हर साल स्वामी जगदीश दास जी के सान्निध्य में रहना मेरा सौभाग्य है। उनका आशीर्वाद हमेशा साथ रहता है।",
    },
  },
  {
    name: { en: "Kavita Singh", hi: "कविता सिंह" },
    city: { en: "Lucknow", hi: "लखनऊ" },
    quote: {
      en: "From my very first visit to the ashram I felt a deep peace of mind. The discourses of Swami Jagdish Das Ji reach straight to the heart.",
      hi: "आश्रम में पहली यात्रा से ही मन को एक गहरी शांति मिली। स्वामी जगदीश दास जी के प्रवचन सीधे दिल तक पहुँचते हैं।",
    },
  },
];

const PAGE_SIZE = 2;
const PAGE_COUNT = Math.ceil(TESTIMONIALS.length / PAGE_SIZE);

function StarRow() {
  return (
    <div className="flex gap-0.5 text-gold-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

function TestimonialCard({ t, i }: { t: (typeof TESTIMONIALS)[number]; i: number }) {
  const tr = useT();
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300 hover:shadow-xl">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-6 select-none font-heading text-8xl leading-none text-saffron-50"
      >
        &#10098;
      </span>

      <div className="relative flex items-center gap-3">
        <span
          className={`flex h-12 w-12 flex-none items-center justify-center rounded-full bg-linear-to-br shadow-md ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]}`}
        >
          <User size={20} color="white" />
        </span>
        <div>
          <p className="font-heading text-base font-semibold text-saffron-900">
            {tr(t.name)}
          </p>
          <p className="font-body text-xs text-saffron-600">{tr(t.city)}</p>
        </div>
      </div>

      <div className="relative mt-3">
        <StarRow />
      </div>

      <p className="relative mt-4 flex-1 font-body text-sm leading-relaxed text-saffron-700/90">
        &#8220;{tr(t.quote)}&#8221;
      </p>
    </div>
  );
}

export default function Testimonials() {
  const tr = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  const goTo = (index: number) => {
    setPage(((index % PAGE_COUNT) + PAGE_COUNT) % PAGE_COUNT);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.set(headingRef.current, { y: 30, opacity: 0 });
        gsap.to(headingRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      const cards = gridRef.current ? Array.from(gridRef.current.children) : [];
      if (cards.length) {
        gsap.set(cards, { y: 40, opacity: 0 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      if (mobileRef.current) {
        gsap.set(mobileRef.current, { y: 40, opacity: 0 });
        gsap.to(mobileRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: mobileRef.current,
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
      id="testimonials"
      className="w-full bg-saffron-50 py-7 md:py-10"
    >
      <Container>
        <div ref={headingRef} className="text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
            {tr("tm.eyebrow")}
          </span>
          <h2 className="mt-1 font-heading text-3xl md:text-5xl font-semibold text-saffron-800">
            {tr("tm.heading")}
          </h2>
          <p className="mx-auto mt-2 max-w-md font-body text-saffron-700/80">
            {tr("tm.sub")}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name.en} t={t} i={i} />
          ))}
        </div>

        <div ref={mobileRef} className="mt-10 sm:hidden">
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${page * 100}%)` }}
              >
                {Array.from({ length: PAGE_COUNT }).map((_, pageIndex) => (
                  <div
                    key={pageIndex}
                    className="flex w-full flex-none flex-col gap-4"
                  >
                    {TESTIMONIALS.slice(
                      pageIndex * PAGE_SIZE,
                      pageIndex * PAGE_SIZE + PAGE_SIZE
                    ).map((t, i) => (
                      <TestimonialCard
                        key={t.name.en}
                        t={t}
                        i={pageIndex * PAGE_SIZE + i}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => goTo(page - 1)}
              aria-label={tr("tm.prev")}
              className="absolute left-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-200 bg-white text-saffron-700 shadow-md"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              aria-label={tr("tm.next")}
              className="absolute right-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-200 bg-white text-saffron-700 shadow-md"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {Array.from({ length: PAGE_COUNT }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={tr("tm.goTo", { n: i + 1 })}
                className={`h-2.5 rounded-full transition-all ${
                  i === page ? "w-6 bg-saffron-600" : "w-2.5 bg-gold-200"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
