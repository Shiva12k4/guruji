"use client";

import { useState } from "react";
import { Check, Copy, QrCode, Smartphone } from "lucide-react";
import { UPI, UPI_LINK } from "@/constants/donation";
import { useT } from "@/lib/i18n";

export default function UpiCard() {
  const tr = useT();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the ID is still visible to copy by hand */
    }
  };

  return (
    <div className="w-full rounded-2xl border border-gold-200/60 bg-white p-6 text-left shadow-xl">
      <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold text-saffron-900">
        <QrCode size={22} className="text-saffron-600" />
        {tr("upi.title")}
      </h2>
      <p className="mt-1 font-body text-sm text-saffron-700/80">{tr("upi.sub")}</p>

      <div className="mx-auto mt-5 w-44 rounded-xl border border-gold-200 bg-white p-2 shadow-sm sm:w-48">
        <img
          src="/assets/upi-qr.svg"
          alt={tr("upi.qrAlt")}
          width={192}
          height={192}
          className="h-auto w-full"
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-saffron-100 pt-4 font-body text-sm">
        <span className="flex-none text-saffron-700/70">{tr("upi.id")}</span>
        <span className="flex items-center gap-2 font-semibold text-saffron-900">
          <span className="break-all">{UPI.id}</span>
          <button
            type="button"
            onClick={copy}
            aria-label={tr("bank.copy", { label: tr("upi.id") })}
            className="flex-none rounded-md p-1.5 text-saffron-600 transition-colors hover:bg-saffron-50"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </span>
      </div>
      <p className="mt-2 font-body text-sm text-saffron-700/70">
        {tr("upi.payee")}: <span className="font-semibold text-saffron-900">{tr("brand.swamiShort")}</span>
      </p>

      {/* UPI deep links only work on phones, so the button is mobile-only */}
      <a
        href={UPI_LINK}
        className="mt-5 flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-6 py-3 font-body text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] md:hidden"
      >
        <Smartphone size={16} />
        {tr("upi.payButton")}
      </a>
    </div>
  );
}
