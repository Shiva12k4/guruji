import type { L } from "@/lib/translations";

export type VideoItem = {
  src: string;
  title: L;
  /** "contain" for landscape clips so they aren't cropped inside 9:16 cards */
  fit?: "cover" | "contain";
};

export const VIDEOS: VideoItem[] = [
  { src: "/assets/homepage-video.mp4", title: { en: "Maha Aarti Darshan", hi: "महा आरती दर्शन" } },
  { src: "/assets/homepage-video2.mp4", title: { en: "Satsang Discourse", hi: "सत्संग प्रवचन" } },
  { src: "/assets/homepage-video3.mp4", title: { en: "Bhajan Sandhya", hi: "भजन संध्या" } },
  { src: "/assets/homepage-video4.mp4", title: { en: "Glimpses of the Yatra", hi: "यात्रा की झलकियाँ" } },
  { src: "/assets/homepage-video5.mp4", title: { en: "Children's Meal (Prasad)", hi: "बाल भोजन प्रसाद" } },
  { src: "/assets/homepage-video6.mp4", title: { en: "Havan Poornahuti", hi: "हवन पूर्णाहुति" } },
  { src: "/assets/homepage-video7.mp4", title: { en: "Sangam Snan, Prayagraj", hi: "संगम स्नान, प्रयागराज" }, fit: "contain" },
  { src: "/assets/homepage-video8.mp4", title: { en: "Feeding Birds at the Sangam", hi: "संगम पर पक्षी सेवा" } },
];
