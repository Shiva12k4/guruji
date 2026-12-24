import type { Metadata } from "next";
import EventsContent from "@/components/EventsContent";

export const metadata: Metadata = {
  title: "Events | Shri Ram Maruti Dham",
  description:
    "Prayagraj Magh Mela 2027 (15 January to 20 February): Shri Ram Maruti Dham Camp, major snan dates, and the Mahalakshmi Mahayagya and bhandara.",
};

export default function EventsPage() {
  return <EventsContent />;
}
