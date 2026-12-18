import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import FloatingDonate from "@/components/FloatingDonate";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
