import type { ReactNode } from "react";

export default function DonateCard({
  icon,
  title,
  badge,
  delay = 0,
  children,
}: {
  icon: ReactNode;
  title: string;
  badge?: ReactNode;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <div
      className="fade-up flex h-full flex-col overflow-hidden rounded-3xl bg-white text-left shadow-2xl ring-1 ring-gold-300/50"
      style={{ "--d": `${delay}s` } as React.CSSProperties}
    >
      <div className="relative flex items-center justify-between gap-3 bg-linear-to-r from-saffron-800 via-saffron-700 to-saffron-600 px-6 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-gold-300/20"
        />
        <h2 className="relative flex items-center gap-3 font-heading text-2xl font-semibold text-gold-100">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/15 text-gold-100 ring-1 ring-gold-200/40">
            {icon}
          </span>
          {title}
        </h2>
        {badge}
      </div>
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </div>
  );
}
