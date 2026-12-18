import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollRefresh from "@/components/ScrollRefresh";
import VideoGallery from "@/components/VideoGallery";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Videos | Shri Ram Maruti Dham",
  description: "Videos of satsang, aarti, yatra and festivals of Swami Jagdish Das Ji Maharaj.",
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
