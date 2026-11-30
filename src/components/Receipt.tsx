import React from "react";
import { WhatsAppIcon } from "@/components/Icons";

interface ReceiptProps {
  no: number;
  badge?: string;
  name: string;
  items: { label: string; note?: string }[];
  setupFee: string;
  monthlyFee: string;
  savings?: string;
  href: string;
  cta: string;
  popular?: boolean;
}

const Row: React.FC<{ left: React.ReactNode; right: React.ReactNode; strong?: boolean }> = ({ left, right, strong }) => (
  <div className={`flex items-end gap-1 ${strong ? "text-[15px] font-semibold text-ink" : "text-[13px] text-slate-600"}`}>
    <span className="shrink-0">{left}</span>
    <span className="leader" aria-hidden="true" />
    <span className="shrink-0 tabular-nums">{right}</span>
  </div>
);

/** A bundle shown as a printed shop bill, torn at the bottom. */
export const Receipt: React.FC<ReceiptProps> = ({ no, badge, name, items, setupFee, monthlyFee, savings, href, cta, popular }) => {
  const [price, period = "/ mo"] = monthlyFee.split(/\s(?=\/)/);
  return (
    <article className={`receipt h-full flex flex-col px-6 sm:px-7 pt-7 pb-8 font-mono ${popular ? "lg:-translate-y-4" : ""}`}>
      <header className="text-center">
        <div className="font-display text-xl font-bold tracking-tight">TechWale</div>
        <div className="text-[11px] text-slate-500">Mumbai · Bill no. {String(no).padStart(4, "0")}</div>
      </header>

      <div className="mt-5 border-t-2 border-dashed border-[#d9ccb0] pt-4 flex items-start justify-between gap-3">
        <div>
          {badge && <div className="text-[12px] text-chili-ink">{badge}</div>}
          <h3 className="font-display text-[22px] font-bold leading-tight tracking-tight">{name}</h3>
        </div>
        {popular && <span className="stamp shrink-0 text-chili-ink">Most popular</span>}
      </div>

      <ul className="mt-5 space-y-2 flex-1">
        {items.map((it) => (
          <li key={it.label}>
            <Row left={it.label} right="✓" />
            {it.note && <div className="text-[11px] text-slate-400">{it.note}</div>}
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t-2 border-dashed border-[#d9ccb0] pt-4 space-y-2">
        <Row left="Setup (one time)" right={setupFee} />
        <Row strong left="Monthly" right={`${price} ${period}`} />
        {savings && <p className="pt-1 text-[11px] text-leaf">{savings}</p>}
      </div>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`mt-6 font-sans inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-colors ${
          popular ? "bg-leaf text-white hover:bg-[#095c42]" : "bg-ink text-white hover:bg-leaf"
        }`}
      >
        <WhatsAppIcon className="w-4 h-4" /> {cta}
      </a>
      <p className="mt-3 text-center text-[11px] text-slate-400">Thank you, visit again</p>
    </article>
  );
};
