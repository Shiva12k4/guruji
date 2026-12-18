import type { Metadata } from "next";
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

const SWAMI = "Swami Jagdish Das Ji Maharaj";

export const metadata: Metadata = {
  title: "About Us | Shri Ram Maruti Dham",
  description: `Shri Ram Maruti Dham, Varanasi aur ${SWAMI} ka parichay: sant parampara, 151 Maha Yagya ka sankalp, satsang aur seva karya.`,
};

const STATS = [
  { value: "151", label: "Maha Yagya" },
  { value: "21", label: "Varsh (2005–2026)" },
  { value: "15+", label: "Rajya" },
];

const WORK = [
  {
    icon: Flame,
    title: "Shri Maruti Maha Yagya",
    text: "2005 se 2026 tak desh ke alag-alag rajyon mein 151 Maha Yagya ka sankalp, jisme hazaaron shraddhalu juday.",
    href: "/maha-yagya",
    cta: "Yatra dekhein",
  },
  {
    icon: Sparkles,
    title: "Satsang aur Pravachan",
    text: "Hanuman bhakti, satsang aur pravachan ke madhyam se jeevan mein shanti aur disha ka sandesh.",
    href: "/videos",
    cta: "Videos dekhein",
  },
  {
    icon: UtensilsCrossed,
    title: "Seva Karya",
    text: "Bal bhojan, prasad vitran aur pakshi seva jaise karya, jo ashram ki seva bhavna ko zameen par laate hain.",
    href: "/videos",
    cta: "Seva ki jhalak",
  },
  {
    icon: Users,
    title: "Utsav aur Yatra",
    text: "Guru Purnima Mahotsav, Magh Mela aur yatraon mein sant sannidhya ka avsar sabhi bhakton ke liye.",
    href: "/#guru-purnima",
    cta: "Mahotsav dekhein",
  },
];

const PHOTOS = [
  { src: "/assets/real-yagya-havan.webp", alt: "Maha Yagya havan" },
  { src: "/assets/real-yatra-procession.webp", alt: "Yatra" },
  { src: "/assets/real-hanuman-mandir.webp", alt: "Hanuman Mandir" },
  { src: "/assets/real-durga-devi.webp", alt: "Durga Devi" },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[55vh] w-full items-end overflow-hidden bg-saffron-950 md:min-h-[65vh]">
        <img
          src="/assets/ashram-night.webp"
          alt="Shri Ram Maruti Dham Ashram, Varanasi"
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
            About Us
          </span>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-gold-100 drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)] md:text-6xl">
            Shri Ram Maruti Dham
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-saffron-100/90 md:text-lg">
            Hanuman bhakti, satsang aur seva ka pavitra dham, Upasana Nagar,
            Varanasi.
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
                  alt={SWAMI}
                  className="h-full w-full object-cover object-[center_25%]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
                &mdash; Sant Parichay
              </span>
              <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-saffron-900 md:text-5xl">
                {SWAMI}
              </h2>
              <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-saffron-700/90">
                <p>
                  {SWAMI} ne apna jeevan Hanuman bhakti, satsang aur samaj seva
                  ko samarpit kiya hai. Varshon ki sadhna aur anubhav ke
                  madhyam se unhone hazaaron shraddhaluon ko dharm ke path par
                  agrasar kiya hai.
                </p>
                <p>
                  Unka jeevan tyaag, karuna aur bhakti ka jeeta jaagta
                  udaharan hai. Aaj bhi wo desh-videsh mein satsang, pravachan
                  aur yatra ke madhyam se logon tak Hanuman ji ka ashirwad
                  pahunchate hain.
                </p>
                <p>
                  2005 se 2026 tak unhone desh ke alag-alag rajyon mein 151 Shri
                  Maruti Maha Yagya ka sankalp liya, jo bhakti aur seva ki ek
                  anokhi misaal hai.
                </p>
              </div>

              <figure className="mt-6 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
                <blockquote className="font-heading text-lg italic leading-relaxed text-saffron-800">
                  Guru ki kripa se hi jeevan mein sacchi shanti aur disha milti
                  hai.
                </blockquote>
                <figcaption className="mt-2 font-body text-xs text-saffron-500">
                  &mdash; {SWAMI}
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
                  {stat.label}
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
                  alt="Yogiraj Shri Devraha Baba"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="lg:order-1 lg:col-span-8">
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-saffron-500">
                &mdash; Sant Parampara
              </span>
              <h2 className="mt-2 font-heading text-3xl font-semibold leading-tight text-saffron-900 md:text-5xl">
                Yogiraj Shri Devraha Baba
              </h2>
              <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-saffron-700/90">
                <p>
                  Yogiraj Shri Devraha Baba was a great Siddha Yogi saint of
                  India, renowned as the &quot;ageless Yogi.&quot;
                </p>
                <p>
                  He spent his early years on a machan by the Sarayu river in
                  Deoria, Uttar Pradesh, and later lived atop a machan by the
                  Yamuna in Vrindavan, dedicated to his spiritual practice.
                </p>
                <p>
                  He left his mortal body on 19th June 1990 in Vrindavan. His
                  Samadhi Sthal in Vrindavan remains a revered site for
                  devotees to this day.
                </p>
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
              Hamare Karya
            </span>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-saffron-800 md:text-5xl">
              Bhakti se Seva Tak
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WORK.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-gold-200 bg-gold-50/50 p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-saffron-600 text-white">
                  <item.icon size={20} />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-saffron-900">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-saffron-700/90">
                  {item.text}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-saffron-600 hover:text-saffron-800"
                >
                  {item.cta}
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
                <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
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
                Ashram Padhariye
              </h2>
              <ul className="mt-6 space-y-4 font-body text-sm text-saffron-100/90">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 text-gold-200">
                    <MapPin size={16} />
                  </span>
                  <span className="pt-1.5">
                    Upasana Nagar, G.T. Road (Bypass),
                    <br />
                    Varanasi, Uttar Pradesh - 221106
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
                Seva Mein Sahyog Dein
              </h3>
              <p className="mt-2 font-body text-sm text-saffron-100/90">
                Aapka daan Hanuman bhakti, satsang aur seva karyon ko aage
                badhane mein madad karta hai.
              </p>
              <Link
                href="/donate"
                className="donate-pulse mt-5 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-9 py-3.5 font-body text-base font-semibold text-white shadow-xl ring-2 ring-gold-300/70 transition-transform hover:scale-105"
              >
                <Heart size={18} className="fill-white" />
                Donate Now
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
