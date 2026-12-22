"use client";

import { QrCode, Smartphone } from "lucide-react";
import { UPI, UPI_LINK } from "@/constants/donation";
import { useT } from "@/lib/i18n";
import DonateCard from "./DonateCard";
import CopyButton from "./CopyButton";

const APPS = ["Google Pay", "PhonePe", "Paytm", "BHIM"];

export default function UpiCard() {
  const tr = useT();

  return (
    <DonateCard icon={<QrCode size={20} />} title={tr("upi.title")} delay={0.05}>
      <p className="text-center font-body text-sm text-saffron-700/80">{tr("upi.sub")}</p>

      {/* QR with gold corner brackets */}
      <div className="relative mx-auto mt-5 w-fit rounded-2xl bg-saffron-50 p-5">
        {["left-0 top-0 border-l-4 border-t-4 rounded-tl-2xl", "right-0 top-0 border-r-4 border-t-4 rounded-tr-2xl", "left-0 bottom-0 border-l-4 border-b-4 rounded-bl-2xl", "right-0 bottom-0 border-r-4 border-b-4 rounded-br-2xl"].map((c) => (
          <span key={c} aria-hidden="true" className={`absolute h-7 w-7 border-saffron-500 ${c}`} />
        ))}
        <div className="rounded-xl bg-white p-3 shadow-md">
          <img
            src="/assets/upi-qr.svg"
            alt={tr("upi.qrAlt")}
            width={224}
            height={224}
            className="h-auto w-48 sm:w-56"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        <span className="w-full text-center font-body text-xs text-saffron-700/70">{tr("upi.apps")}</span>
        {APPS.map((a) => (
          <span key={a} className="rounded-full border border-gold-200 bg-gold-50 px-2.5 py-0.5 font-body text-[11px] font-medium text-saffron-800">
            {a}
          </span>
        ))}
      </div>

      <dl className="mt-5 space-y-2 font-body text-sm">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-saffron-50/80 px-4 py-3">
          <div className="min-w-0">
            <dt className="text-xs text-saffron-700/70">{tr("upi.id")}</dt>
            <dd className="break-all font-semibold text-saffron-900">{UPI.id}</dd>
          </div>
          <CopyButton value={UPI.id} label={tr("upi.id")} />
        </div>
        <div className="rounded-xl bg-saffron-50/80 px-4 py-3">
          <dt className="text-xs text-saffron-700/70">{tr("upi.payee")}</dt>
          <dd className="font-semibold text-saffron-900">{tr("brand.swamiShort")}</dd>
        </div>
      </dl>

      {/* UPI deep links only work on phones, so the button is mobile-only */}
      <a
        href={UPI_LINK}
        className="mt-5 flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-saffron-500 to-saffron-700 px-6 py-3.5 font-body text-sm font-semibold text-white shadow-lg ring-2 ring-gold-300/70 transition-transform hover:scale-[1.02] md:hidden"
      >
        <Smartphone size={16} />
        {tr("upi.payButton")}
      </a>
    </DonateCard>
  );
}
