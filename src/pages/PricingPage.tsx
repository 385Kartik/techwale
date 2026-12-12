import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { pricingFaqs } from "@/data/faqs";
import { Reveal } from "@/components/Reveal";
import { BillingToggle, PlanPrice, PricingNotes, planPriceText, yearlySaving, type BillingPeriod } from "@/components/PlanPricing";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const saving = yearlySaving(servicesData.flatMap((s) => s.plans));

export const PricingPage: React.FC = () => {
  const [period, setPeriod] = useState<BillingPeriod>("yearly");
  return (
    <div className="w-full bg-paper text-ink">
      <PageHero
        title="Simple, honest pricing."
        accent="No surprises"
        sub="Plans by team size or usage, with no setup fee on ChatBox, ChatSy, VendorFlow, WebCraft and Vani AI. Pay yearly for the lowest price."
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
          {[["#platforms", "All platforms"], ["#faq", "Questions"]].map(([href, label]) => (
            <a key={href} href={href} className="underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">{label}</a>
          ))}
        </div>
      </PageHero>

      {/* ═══════ EVERY PLATFORM, ONE AFTER ANOTHER ═══════ */}
      <section id="platforms" className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">Choose your platform</h2>
                <p className="mt-4 text-lg text-slate-600">Start with what you need today and add more as you grow.</p>
              </div>
              <BillingToggle value={period} onChange={setPeriod} saving={saving} />
            </div>
          </Reveal>

          <div className="mt-14 space-y-6">
            {servicesData.map((s) => {
              const c = plainCopy[s.id] ?? defaultCopy;
              return (
                <Reveal key={s.id}>
                  <div id={s.id} className="rounded-2xl bg-white p-6 sm:p-10 scroll-mt-24">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                      <div className="max-w-2xl">
                        <span className={`text-sm font-semibold ${c.accent.text}`}>{s.categoryLabel}</span>
                        <h3 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">{s.shortName}</h3>
                        <p className="mt-2 text-slate-600 leading-relaxed">{c.short}</p>
                      </div>
                      <Link
                        to={`/services/${s.id}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-chili-ink transition-colors shrink-0"
                      >
                        See how it works <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className={`mt-8 grid grid-cols-1 gap-4 ${s.plans.length >= 3 ? "md:grid-cols-3" : s.plans.length === 2 ? "md:grid-cols-2" : ""}`}>
                      {s.plans.map((plan) => (
                        <div
                          key={plan.name}
                          className={`flex flex-col rounded-xl p-6 ${plan.recommended ? "bg-haldi/40" : "bg-paper-2"}`}
                        >
                          {plan.recommended && <span className="text-xs font-semibold text-chili-ink mb-1">Most popular</span>}
                          <h4 className="text-lg font-semibold">{plan.name}</h4>
                          <div className="mt-3">
                            <PlanPrice plan={plan} period={period} />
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
                            href={waLink(`Hi TechWale! I want to start ${s.shortName} on the ${plan.name} plan (${planPriceText(plan, period)}).`)}
                            target="_blank"
                            rel="noreferrer"
                            className={`btn-arrow mt-6 inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${plan.recommended ? "bg-leaf hover:bg-[#095c42]" : "bg-ink hover:bg-leaf"}`}
                          >
                            Choose {plan.name} <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                    <PricingNotes notes={s.pricingNotes} className="mt-6" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ FAQ ═══════ */}
      <section id="faq" className="px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[860px] mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-center">Frequently asked questions</h2>
          <div className="mt-10">
            <FAQAccordion items={pricingFaqs} />
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="px-4 sm:px-8 pb-24">
        <div className="max-w-[1200px] mx-auto rounded-2xl bg-leaf text-white px-6 sm:px-16 py-14 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1] max-w-2xl mx-auto">Not sure which plan fits?</h2>
          <p className="mt-4 text-lg text-white/85 max-w-xl mx-auto">Tell us about your team and we will suggest the right setup, free of charge.</p>
          <a
            href={waLink("Hi TechWale! Can you help me choose the right plan?")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-leaf text-sm font-semibold hover:bg-bubble transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
