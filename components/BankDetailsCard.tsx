"use client";

import { BadgeCheck, Building2, Hash, KeyRound, Landmark, User } from "lucide-react";
import { BANK_DETAILS, TAX_80G } from "@/constants/donation";
import { useT } from "@/lib/i18n";
import DonateCard from "./DonateCard";
import CopyButton from "./CopyButton";

const BANK_ROWS = [
  { key: "account-name", label: "bank.accountName", icon: User, value: BANK_DETAILS.accountName },
  { key: "bank", label: "bank.bank", icon: Building2, bankName: true },
  { key: "account-no", label: "bank.accountNo", icon: Hash, value: BANK_DETAILS.accountNumber, copy: true },
  { key: "ifsc", label: "bank.ifsc", icon: KeyRound, value: BANK_DETAILS.ifsc, copy: true },
] as const;

export default function BankDetailsCard() {
  const tr = useT();

  return (
    <DonateCard
      icon={<Landmark size={20} />}
      title={tr("bank.title")}
      delay={0.15}
      badge={
        <span className="relative inline-flex flex-none items-center gap-1 rounded-full bg-gold-100 px-3 py-1 font-body text-xs font-semibold text-saffron-800 shadow">
          <BadgeCheck size={14} />
          {tr("donate.badge80g")}
        </span>
      }
    >
      <dl className="flex flex-1 flex-col gap-2 font-body text-sm">
        {BANK_ROWS.map((row) => {
          const value = "bankName" in row ? tr("bank.bankName") : row.value;
          return (
            <div
              key={row.key}
              className="flex flex-1 items-center gap-3 rounded-xl bg-saffron-50/80 px-4 py-3"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-saffron-600 shadow-sm">
                <row.icon size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-xs text-saffron-700/70">{tr(row.label)}</dt>
                <dd className="break-words font-semibold text-saffron-900">{value}</dd>
              </div>
              {"copy" in row && <CopyButton value={row.value} label={tr(row.label)} />}
            </div>
          );
        })}
      </dl>

      <p className="mt-4 flex items-center gap-2 rounded-xl border border-gold-200 bg-gold-50 px-4 py-3 font-body text-xs font-medium text-saffron-800">
        <BadgeCheck size={16} className="flex-none text-saffron-600" />
        {tr("bank.urn", { urn: TAX_80G.urn })}
      </p>
    </DonateCard>
  );
}
