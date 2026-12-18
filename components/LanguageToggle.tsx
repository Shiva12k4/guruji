"use client";

import { useLang, useT } from "@/lib/i18n";

const OPTIONS = [
  { code: "hi", label: "हिं" },
  { code: "en", label: "EN" },
] as const;

export default function LanguageToggle({ scrolled = false }: { scrolled?: boolean }) {
  const { lang, setLang } = useLang();
  const tr = useT();

  return (
    <div
      role="group"
      aria-label={tr("nav.language")}
      className={`flex flex-none items-center rounded-full p-0.5 text-xs font-semibold ${
        scrolled ? "bg-saffron-100" : "bg-white/15 backdrop-blur-sm"
      }`}
    >
      {OPTIONS.map((o) => {
        const active = lang === o.code;
        return (
          <button
            key={o.code}
            type="button"
            onClick={() => setLang(o.code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active
                ? "bg-saffron-600 text-white shadow"
                : scrolled
                  ? "text-saffron-800 hover:bg-saffron-200"
                  : "text-gold-100 hover:bg-white/15"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
