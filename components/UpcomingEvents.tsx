"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Container from "./Container";
import { useT } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
  {
    day: "12",
    month: { en: "Oct", hi: "अक्टू" },
    year: "2026",
    time: { en: "6:00 AM – 9:00 PM", hi: "सुबह 6:00 – रात 9:00" },
    city: { en: "Delhi", hi: "दिल्ली" },
    venue: { en: "Hanuman Mandir, Connaught Place", hi: "हनुमान मंदिर, कनॉट प्लेस" },
    title: { en: "Maha Rudrabhishek Puja", hi: "महा रुद्राभिषेक पूजा" },
    photo: "/assets/event1.webp",
  },
  {
    day: "26",
    month: { en: "Oct", hi: "अक्टू" },
    year: "2026",
    time: { en: "5:30 PM – 8:30 PM", hi: "शाम 5:30 – रात 8:30" },
    city: { en: "Mumbai", hi: "मुंबई" },
    venue: { en: "Shree Ashram Hall, Andheri", hi: "श्री आश्रम हॉल, अंधेरी" },
    title: { en: "Swami Jagdish Das Ji Satsang Sabha", hi: "स्वामी जगदीश दास जी सत्संग सभा" },
    photo: "/assets/parmarth-niketan-ashram.webp",
  },
  {
    day: "08",
    month: { en: "Nov", hi: "नवं" },
    year: "2026",
    time: { en: "7:00 AM – 12:00 PM", hi: "सुबह 7:00 – दोपहर 12:00" },
    city: { en: "Jaipur", hi: "जयपुर" },
    venue: { en: "Birla Mandir Premises", hi: "बिड़ला मंदिर प्रांगण" },
    title: { en: "Hanuman Chalisa Path (108 Times)", hi: "हनुमान चालीसा पाठ (108 बार)" },
    photo: "/assets/event2.webp",
  },
  {
    day: "22",
    month: { en: "Nov", hi: "नवं" },
    year: "2026",
    time: { en: "4:00 PM – 9:00 PM", hi: "शाम 4:00 – रात 9:00" },
    city: { en: "Varanasi", hi: "वाराणसी" },
    venue: { en: "Ganga Ghat, Assi Ghat", hi: "गंगा घाट, अस्सी घाट" },
    title: { en: "Sandhya Aarti and Bhajan Sandhya", hi: "संध्या आरती एवं भजन संध्या" },
    photo: "/assets/event3.webp",
  },
  {
    day: "05",
    month: { en: "Dec", hi: "दिसं" },
    year: "2026",
    time: { en: "6:00 AM – 6:00 PM", hi: "सुबह 6:00 – शाम 6:00" },
    city: { en: "Ayodhya", hi: "अयोध्या" },
    venue: { en: "Ram Janmabhoomi Path", hi: "राम जन्मभूमि पथ" },
    title: { en: "Maha Yatra and Darshan", hi: "महा यात्रा एवं दर्शन" },
    photo: "/assets/event4.webp",
  },
  {
    day: "19",
    month: { en: "Dec", hi: "दिसं" },
    year: "2026",
    time: { en: "5:00 PM – 8:00 PM", hi: "शाम 5:00 – रात 8:00" },
    city: { en: "Haridwar", hi: "हरिद्वार" },
    venue: { en: "Har Ki Pauri", hi: "हर की पौड़ी" },
    title: { en: "Ganga Aarti Sammelan", hi: "गंगा आरती सम्मेलन" },
    photo: "/assets/event5.webp",
  },
  {
    day: "02",
    month: { en: "Jan", hi: "जन" },
    year: "2027",
    time: { en: "9:00 AM – 1:00 PM", hi: "सुबह 9:00 – दोपहर 1:00" },
    city: { en: "Ujjain", hi: "उज्जैन" },
    venue: { en: "Mahakaleshwar Premises", hi: "महाकालेश्वर प्रांगण" },
    title: { en: "New Year Blessing Ceremony", hi: "नववर्ष आशीर्वाद समारोह" },
    photo: "/assets/event6.webp",
  },
  {
    day: "16",
    month: { en: "Jan", hi: "जन" },
    year: "2027",
    time: { en: "6:30 PM – 9:30 PM", hi: "शाम 6:30 – रात 9:30" },
    city: { en: "Pune", hi: "पुणे" },
    venue: { en: "Shivaji Nagar Community Hall", hi: "शिवाजी नगर कम्युनिटी हॉल" },
    title: { en: "Satsang and Prasad Distribution", hi: "सत्संग एवं प्रसाद वितरण" },
    photo: "/assets/event7.webp",
  },
];

export default function UpcomingEvents() {
  const tr = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(() => Math.floor(EVENTS.length / 2));
  const [offset, setOffset] = useState(0);

  const updateOffset = (index: number) => {
    const viewport = viewportRef.current;
    const card = cardRefs.current[index];
    if (!viewport || !card) return;
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    setOffset(cardCenter - viewport.clientWidth / 2);
  };

  const goTo = (index: number) => {
    const range = EVENTS.length;
    const wrapped = ((index % range) + range) % range;
    setActiveIndex(wrapped);
    updateOffset(wrapped);
  };

  useEffect(() => {
    updateOffset(activeIndex);
    const handleResize = () => updateOffset(activeIndex);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

      if (carouselRef.current) {
        gsap.set(carouselRef.current, { y: 40, opacity: 0 });
        gsap.to(carouselRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="w-full bg-white py-7 md:py-10">
      <Container>
        <div ref={headingRef} className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
              {tr("events.eyebrow")}
            </span>
            <h2 className="mt-1 font-heading text-3xl md:text-5xl font-semibold text-saffron-800">
              {tr("events.heading")}
            </h2>
            <p className="mt-2 max-w-md font-body text-saffron-700/80">
              {tr("events.sub")}
            </p>
          </div>
          <a
            href="#"
            className="group mt-2 flex items-center gap-1.5 font-body text-sm font-semibold text-saffron-700 hover:text-saffron-900 sm:mt-0"
          >
            {tr("events.viewAll")}
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>

        <div ref={carouselRef} className="relative mt-10">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label={tr("events.prev")}
            className="absolute left-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-200 bg-white text-saffron-700 shadow-md transition-colors hover:bg-saffron-50 sm:-left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label={tr("events.next")}
            className="absolute right-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-200 bg-white text-saffron-700 shadow-md transition-colors hover:bg-saffron-50 sm:-right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div ref={viewportRef} className="overflow-hidden py-6">
            <div
              className="flex items-center gap-5 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${offset}px)` }}
            >
              {EVENTS.map((event, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={i}
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    onClick={() => goTo(i)}
                    className={`group w-[74vw] flex-none cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-md transition-all duration-500 ease-out sm:w-72 md:w-80 ${
                      isActive
                        ? "scale-100 border-saffron-300 opacity-100 shadow-2xl sm:scale-110"
                        : "scale-90 border-gold-200 opacity-50 shadow-sm"
                    }`}
                  >
                    <div className="relative aspect-4/3 overflow-hidden">
                      <img
                        src={event.photo}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                      <div className="absolute left-3 top-3 flex h-14 w-14 flex-none flex-col items-center justify-center rounded-xl bg-saffron-600 text-white shadow-md">
                        <span className="font-heading text-lg font-semibold leading-none">
                          {event.day}
                        </span>
                        <span className="mt-0.5 font-body text-[10px] uppercase tracking-wide">
                          {tr(event.month)}
                        </span>
                      </div>

                      {i === 0 && (
                        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-wide text-saffron-700 shadow-md">
                          {tr("events.nextBadge")}
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <span className="flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-wide text-saffron-600">
                        <MapPin size={12} />
                        {tr(event.city)}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-saffron-900">
                        {tr(event.title)}
                      </h3>
                      <p className="mt-1 font-body text-sm text-saffron-700/80">
                        {tr(event.venue)}
                      </p>
                      <p className="mt-1 font-body text-xs text-gold-600">
                        {tr(event.time)} &middot; {event.year}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {EVENTS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={tr("events.goTo", { n: i + 1 })}
                className={`h-2.5 rounded-full transition-all ${
                  i === activeIndex ? "w-6 bg-saffron-600" : "w-2.5 bg-gold-200"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
