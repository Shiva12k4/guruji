"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useT } from "@/lib/i18n";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const tr = useT();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable (e.g. insecure context): the value is still visible to copy by hand */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={tr("bank.copy", { label })}
      className={`inline-flex flex-none items-center gap-1 rounded-full px-2.5 py-1 font-body text-xs font-semibold transition-colors ${
        copied
          ? "bg-green-100 text-green-700"
          : "bg-saffron-100 text-saffron-700 hover:bg-saffron-200"
      }`}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? tr("donate.copied") : tr("donate.copy")}
    </button>
  );
}
