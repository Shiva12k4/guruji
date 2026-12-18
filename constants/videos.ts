export type VideoItem = {
  src: string;
  title: string;
  /** "contain" for landscape clips so they aren't cropped inside 9:16 cards */
  fit?: "cover" | "contain";
};

export const VIDEOS: VideoItem[] = [
  { src: "/assets/homepage-video.mp4", title: "Maha Aarti Darshan" },
  { src: "/assets/homepage-video2.mp4", title: "Satsang Pravachan" },
  { src: "/assets/homepage-video3.mp4", title: "Bhajan Sandhya" },
  { src: "/assets/homepage-video4.mp4", title: "Yatra Jhalkiyaan" },
  { src: "/assets/homepage-video5.mp4", title: "Bal Bhojan Prasad" },
  { src: "/assets/homepage-video6.mp4", title: "Havan Poornahuti" },
  { src: "/assets/homepage-video7.mp4", title: "Sangam Snan, Prayagraj", fit: "contain" },
  { src: "/assets/homepage-video8.mp4", title: "Sangam par Pakshi Seva" },
];
