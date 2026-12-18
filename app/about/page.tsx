import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Us | Shri Ram Maruti Dham",
  description:
    "Shri Ram Maruti Dham, Varanasi and Swami Jagdish Das Ji Maharaj: the tradition of saints, the resolve of 151 Maha Yagyas, satsang and seva.",
};

export default function AboutPage() {
  return <AboutContent />;
}
