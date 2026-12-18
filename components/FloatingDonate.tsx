"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";

export default function FloatingDonate() {
  const pathname = usePathname();
  if (pathname === "/donate") return null;

  return (
    <Link
      href="/donate"
      className="donate-pulse fixed bottom-5 right-4 z-40 inline-flex md:hidden items-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-5 py-3 font-body text-sm font-semibold text-white shadow-xl ring-2 ring-gold-300/70 transition-transform hover:scale-105 sm:right-6"
    >
      <Heart size={16} className="fill-white" />
      Donate Now
    </Link>
  );
}
