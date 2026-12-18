import type { Metadata } from "next";
import DonateContent from "@/components/DonateContent";

export const metadata: Metadata = {
  title: "Donate | Shri Ram Maruti Dham",
  description:
    "Donate to Shri Ram Maruti Dham Trust and support Hanuman bhakti, satsang and seva. 80G approved.",
};

export default function DonatePage() {
  return <DonateContent />;
}
