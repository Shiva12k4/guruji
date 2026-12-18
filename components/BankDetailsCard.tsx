"use client";

import { useState } from "react";
import { BadgeCheck, Check, Copy, Landmark } from "lucide-react";
import { BANK_DETAILS, TAX_80G } from "@/constants/donation";

const BANK_ROWS = [
  { label: "Account Name", value: BANK_DETAILS.accountName },
  { label: "Bank", value: BANK_DETAILS.bank },
  { label: "Account No.", value: BANK_DETAILS.accountNumber, copy: true },
  { label: "IFSC Code", value: BANK_DETAILS.ifsc, copy: true },
];

export default function BankDetailsCard() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    } catch {
      /* clipboard unavailable (e.g. insecure context) - the value is still visible to copy by hand */
    }
  };

  return (
    <div className="w-full rounded-2xl border border-gold-200/60 bg-white p-6 text-left shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold text-saffron-900">
          <Landmark size={22} className="text-saffron-600" />
          Bank Details
        </h2>
        <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-3 py-1 font-body text-xs font-semibold text-saffron-800">
          <BadgeCheck size={14} />
          {TAX_80G.label}
        </span>
      </div>

      <dl className="mt-5 space-y-4 font-body text-sm">
        {BANK_ROWS.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 border-b border-saffron-100 pb-3 last:border-0 last:pb-0"
          >
            <dt className="flex-none text-saffron-700/70">{row.label}</dt>
            <dd className="flex items-center gap-2 text-right font-semibold text-saffron-900">
              <span className="break-words">{row.value}</span>
              {row.copy && (
                <button
                  type="button"
                  onClick={() => copy(row.value, row.label)}
                  aria-label={`Copy ${row.label}`}
                  className="flex-none rounded-md p-1.5 text-saffron-600 transition-colors hover:bg-saffron-50"
                >
                  {copied === row.label ? <Check size={16} /> : <Copy size={16} />}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 rounded-xl bg-saffron-50 px-4 py-3 font-body text-xs leading-relaxed text-saffron-800/90">
        80G URN: {TAX_80G.urn}
      </p>
    </div>
  );
}
