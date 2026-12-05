import React from "react";
import type { PricingTier } from "@/data/services";

export type BillingPeriod = "yearly" | "quarterly" | "monthly";

const periods: { id: BillingPeriod; label: string }[] = [
  { id: "yearly", label: "Yearly" },
  { id: "quarterly", label: "Quarterly" },
  { id: "monthly", label: "Monthly" },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "Free" means no setup fee; a ₹ amount is a one-time fee; anything else is shown as written. */
export const setupText = (fee: string) =>
  fee === "Free" ? "No setup fee" : fee.startsWith("₹") ? `One-time setup ${fee}` : fee;

/** Price, unit and billing note for a plan in the chosen billing period. */
export const planPrice = (plan: PricingTier, period: BillingPeriod) => {
  if (plan.billing) {
    return {
      price: inr(plan.billing[period]),
      unit: "/ mo",
      note: period === "monthly" ? "billed monthly" : `per month, billed ${period}`,
    };
  }
  const slash = plan.monthlyFee.indexOf("/");
  return {
    price: (slash > 0 ? plan.monthlyFee.slice(0, slash) : plan.monthlyFee).trim(),
    unit: slash > 0 ? plan.monthlyFee.slice(slash) : "",
    note: undefined as string | undefined,
  };
};

/** Short text for WhatsApp messages: "₹1,199 / mo, billed yearly". */
export const planPriceText = (plan: PricingTier, period: BillingPeriod) => {
  const p = planPrice(plan, period);
  return plan.billing ? `${p.price} ${p.unit} (billed ${period})` : plan.monthlyFee;
};

/** Largest saving of yearly over monthly billing across plans, in whole percent. */
export const yearlySaving = (plans: PricingTier[]) =>
  Math.max(0, ...plans.filter((p) => p.billing).map((p) => Math.round((1 - p.billing!.yearly / p.billing!.monthly) * 100)));

export const BillingToggle: React.FC<{ value: BillingPeriod; onChange: (p: BillingPeriod) => void; saving?: number }> = ({ value, onChange, saving }) => (
  <div className="inline-flex flex-wrap items-center justify-center gap-3">
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full bg-paper-2 p-1 ring-1 ring-black/5">
      {periods.map((p) => (
        <button
          key={p.id}
          type="button"
          role="radio"
          aria-checked={value === p.id}
          onClick={() => onChange(p.id)}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
            value === p.id ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
    {saving ? <span className="text-sm font-semibold text-leaf">Save up to {saving}% with yearly billing</span> : null}
  </div>
);

export const PlanPrice: React.FC<{ plan: PricingTier; period: BillingPeriod; large?: boolean }> = ({ plan, period, large }) => {
  const p = planPrice(plan, period);
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className={`${large ? "text-4xl" : "text-3xl"} font-semibold tracking-tight`}>{p.price}</span>
        <span className="text-sm text-slate-400">{p.unit}</span>
      </div>
      {p.note && <div className="mt-1 text-xs text-slate-500">{p.note}</div>}
      {plan.extra && <div className="mt-1 text-xs font-semibold text-slate-700">{plan.extra}</div>}
      <div className="mt-1 text-xs text-slate-400">{setupText(plan.setupFee)}</div>
    </div>
  );
};

export const PricingNotes: React.FC<{ notes?: string[]; className?: string }> = ({ notes, className = "" }) =>
  notes && notes.length > 0 ? (
    <ul className={`space-y-1.5 text-sm text-slate-600 ${className}`}>
      {notes.map((n) => (
        <li key={n} className="flex gap-2">
          <span aria-hidden="true" className="text-slate-400">•</span>
          <span>{n}</span>
        </li>
      ))}
    </ul>
  ) : null;
