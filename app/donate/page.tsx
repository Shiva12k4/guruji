import type { Metadata } from "next";
import { Heart, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import BankDetailsCard from "@/components/BankDetailsCard";

export const metadata: Metadata = {
  title: "Donate | Shri Ram Maruti Dham",
  description:
    "Shri Ram Maruti Dham Trust ko daan dein. Hanuman bhakti, satsang aur seva karyon mein sahyog karein. 80G approved.",
};

const STEPS = [
  "Neeche diye bank account mein apni shraddha anusaar daan bhejein.",
  "Apna naam aur transaction details hume bhejein.",
  "80G receipt aapko di jayegi.",
];

export default function DonatePage() {
  return (
    <main>
      <Navbar />

      <section
        className="relative w-full overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40"
        style={{
          background:
            "linear-gradient(to bottom, #7c2d12 0%, #4a2c14 55%, #2a1408 100%)",
        }}
      >
        <img
          src="/assets/bg-temple-clouds.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <Container className="relative">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-200/90">
              <Heart size={14} className="fill-gold-200" />
              Donate
            </span>
            <h1 className="mt-3 font-heading text-4xl font-semibold text-gold-100 md:text-6xl">
              Seva Mein Sahyog Dein
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-body text-base text-saffron-100/90 md:text-lg">
              Aapka daan Hanuman bhakti, satsang aur seva karyon ko aage badhane
              mein madad karta hai.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
            <BankDetailsCard />

            <div className="rounded-2xl border border-gold-200/25 bg-white/10 p-6 text-left backdrop-blur-sm">
              <h2 className="font-heading text-2xl font-semibold text-gold-100">
                Daan kaise karein
              </h2>
              <ol className="mt-5 space-y-4 font-body text-sm text-saffron-100/90">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-saffron-600 font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>

              <a
                href="tel:+919415818661"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-semibold text-saffron-800 shadow-md transition-transform hover:scale-105"
              >
                <Phone size={15} />
                +91 94158 18661
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
