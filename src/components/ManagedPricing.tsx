import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { PlanPrice, PricingNotes, planPriceText } from "@/components/PlanPricing";
import { companyContact } from "@/data/company";
import { managedNotes, managedPlans } from "@/data/services";

/** Custom website and CRM on a monthly subscription. */
export const ManagedPricing: React.FC = () => (
  <div id="managed" className="rounded-2xl bg-white p-6 sm:p-10 ring-1 ring-black/5 scroll-mt-24">
    <div className="max-w-2xl">
      <span className="text-sm font-semibold text-orange-700">Monthly subscription</span>
      <h3 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Custom website and CRM, built and managed for you</h3>
      <p className="mt-2 text-slate-600 leading-relaxed">No upfront build cost. We build it, host it and keep it updated for one monthly fee.</p>
    </div>
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
      {managedPlans.map((plan) => (
        <div key={plan.name} className={`flex flex-col rounded-xl p-6 ${plan.recommended ? "bg-haldi/40" : "bg-paper-2"}`}>
          {plan.recommended && <span className="text-xs font-semibold text-chili-ink mb-1">Most popular</span>}
          <h4 className="text-lg font-semibold">{plan.name}</h4>
          <div className="mt-3">
            <PlanPrice plan={plan} period="monthly" />
          </div>
          <ul className="mt-5 space-y-3 flex-1">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-slate-700">
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(`Hi TechWale! I want the ${plan.name} monthly plan (${planPriceText(plan, "monthly")}).`)}`}
            target="_blank"
            rel="noreferrer"
            className={`btn-arrow mt-6 inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${plan.recommended ? "bg-leaf hover:bg-[#095c42]" : "bg-ink hover:bg-leaf"}`}
          >
            Choose {plan.name} <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      ))}
    </div>
    <PricingNotes notes={managedNotes} className="mt-6" />
  </div>
);
