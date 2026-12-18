import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollRefresh from "@/components/ScrollRefresh";
import VideoGallery from "@/components/VideoGallery";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Videos | Shri Ram Maruti Dham",
  description: "Swami Jagdish Das Ji Maharaj ke satsang, aarti, yatra aur utsav ke sabhi video.",
};

export default function VideosPage() {
  return (
    <main>
      <ScrollRefresh />
      <Navbar />
      <VideoGallery />
      <Footer />
    </main>
  );
}
