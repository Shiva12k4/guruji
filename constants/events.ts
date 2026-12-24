import type { L } from "@/lib/translations";

export type EventItem = {
  day: string;
  month: L;
  year: string;
  city: L;
  venue: L;
  title: L;
  note: L;
  photo: string;
};

// Source: the client's "Prayagraj Magh Mela 2027" poster (mela 15 Jan - 20 Feb 2027).
const CITY: L = { en: "Prayagraj", hi: "प्रयागराज" };
const VENUE: L = { en: "Shri Ram Maruti Dham Camp, Sector 4", hi: "श्री राम मारुति धाम कैंप, सेक्टर 4" };
const NOTE: L = { en: "Magh Mela 2027", hi: "माघ मेला 2027" };
const JAN: L = { en: "Jan", hi: "जन" };
const FEB: L = { en: "Feb", hi: "फ़र" };

export const EVENTS: EventItem[] = [
  {
    day: "15", month: JAN, year: "2027", city: CITY, venue: VENUE, note: NOTE,
    title: { en: "Makar Sankranti Snan · Magh Mela begins", hi: "मकर संक्रांति स्नान · माघ मेला आरंभ" },
    photo: "/assets/real-yatra-procession.webp",
  },
  {
    day: "22", month: JAN, year: "2027", city: CITY, venue: VENUE, note: NOTE,
    title: { en: "Paush Purnima Snan", hi: "पौष पूर्णिमा स्नान" },
    photo: "/assets/real-jeep-yatra.webp",
  },
  {
    day: "06", month: FEB, year: "2027", city: CITY, venue: VENUE, note: NOTE,
    title: { en: "Mauni Amavasya Snan", hi: "मौनी अमावस्या स्नान" },
    photo: "/assets/real-yatra-procession.webp",
  },
  {
    day: "11", month: FEB, year: "2027", city: CITY, venue: VENUE, note: NOTE,
    title: { en: "Basant Panchami Snan", hi: "बसंत पंचमी स्नान" },
    photo: "/assets/real-yagya-havan.webp",
  },
  {
    day: "20", month: FEB, year: "2027", city: CITY, venue: VENUE, note: NOTE,
    title: { en: "Maghi Purnima Snan · Magh Mela concludes", hi: "माघी पूर्णिमा स्नान · माघ मेला समापन" },
    photo: "/assets/real-jeep-yatra.webp",
  },
];
