import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import FloatingDonate from "@/components/FloatingDonate";

// Fonts are self-hosted (app/fonts) so builds never depend on fetching Google Fonts.
const cormorant = localFont({
  variable: "--font-heading",
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "500 700",
  display: "swap",
});

const poppins = localFont({
  variable: "--font-body",
  src: [
    { path: "./fonts/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shri Ram Maruti Dham | Swami Jagdish Das Ji Maharaj",
  description:
    "Official website of Shri Ram Maruti Dham, Upasana Nagar, Varanasi: blessings, satsang, and yatra of Swami Jagdish Das Ji Maharaj.",
  icons: { icon: "/assets/logo-icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${poppins.variable} h-full overflow-x-hidden antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}
        <FloatingDonate />
      </body>
    </html>
  );
}
