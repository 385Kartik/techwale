import React from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { Link } from "react-router-dom";
import { bundledPackages } from "@/data/pricing";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { Receipt } from "@/components/Receipt";
import { FAQAccordion } from "@/components/FAQAccordion";
import { pricingFaqs } from "@/data/faqs";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const comparisonRows = [
  { feature: "Online store", starter: "Basic store", dealer: "Add-on", enterprise: "Full e-commerce store" },
  { feature: "CRM and invoicing", starter: "Basic lead CRM", dealer: "Operations CRM", enterprise: "Full ERP with GST and TDS" },
  { feature: "WaveConnect team inbox", starter: "2 agents", dealer: "4–5 agents", enterprise: "15 agents, unlimited teams" },
  { feature: "TeamWA phone and call monitor", starter: "Add-on", dealer: "4–6 phones", enterprise: "Up to 15 phones" },
  { feature: "VendorFlow stock bot", starter: "Add-on", dealer: "AI and Excel upload", enterprise: "Includes PDF ledgers" },
  { feature: "AI sales assistant", starter: "Basic menu replies", dealer: "Add-on", enterprise: "Full AI assistant" },
  { feature: "Hosting, SSL and speed network", starter: "Included", dealer: "Included", enterprise: "Included, high availability" },
  { feature: "Daily database backups", starter: "Included", dealer: "Included", enterprise: "Included, with fast recovery" },
  { feature: "Support on WhatsApp", starter: "Standard", dealer: "Priority", enterprise: "Dedicated senior engineer" },
];

export const PricingPage: React.FC = () => {
  return (
    <div className="w-full bg-paper text-ink">
      <PageHero
        title="Simple, flat pricing."
        accent="No surprises"
        sub="One monthly price per plan, however many people use it. Pick a ready-made bundle, or choose just the platforms you need."
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
          {[["#bundles", "Bundles"], ["#platforms", "Single platforms"], ["#faq", "Questions"]].map(([href, label]) => (
            <a key={href} href={href} className="underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">{label}</a>
          ))}
          <Link to="/compare" className="underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
            Compare vs Wati & Gallabox
          </Link>
        </div>
      </PageHero>

      {/* ═══════ BUNDLES ═══════ */}
      <section id="bundles" className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">All-in-one bundles</h2>
              <p className="mt-4 text-lg text-slate-500">Several platforms already connected, set up for you in 24–48 hours</p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {bundledPackages.map((p, i) => (
              <Receipt
                key={p.id}
                no={101 + i}
                badge={p.badge}
                name={p.name}
                items={p.includedServices.map((m) => ({ label: m.serviceName, note: m.tier }))}
                setupFee={p.setupFee}
                monthlyFee={p.monthlyFee}
                savings={p.annualSavingsNote}
                href={waLink(`Hi TechWale! I want to deploy the "${p.name}" (${p.setupFee} setup, ${p.monthlyFee}). Please proceed.`)}
                cta={p.ctaText}
                popular={p.popular}
              />
            ))}
          </div>

          {/* comparison */}
          <Reveal className="mt-16">
            <h3 className="text-2xl font-semibold tracking-tight">Compare the bundles</h3>
            <div className="mt-6 overflow-x-auto rounded-xl ring-1 ring-black/5">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="bg-paper-2 text-slate-500">
                    <th className="py-3 px-5 font-semibold">What you get</th>
                    <th className="py-3 px-5 font-semibold">Starter</th>
                    <th className="py-3 px-5 font-semibold text-chili-ink">Trader</th>
                    <th className="py-3 px-5 font-semibold">Power Suite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {comparisonRows.map((r) => (
                    <tr key={r.feature}>
                      <td className="py-3 px-5 font-medium text-slate-900">{r.feature}</td>
                      <td className="py-3 px-5 text-slate-600">{r.starter}</td>
                      <td className="py-3 px-5 text-slate-900 bg-orange-50/50">{r.dealer}</td>
                      <td className="py-3 px-5 text-slate-600">{r.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INDIVIDUAL PLATFORMS, ONE AFTER ANOTHER ═══════ */}
      <section id="platforms" className="px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">Or choose one platform</h2>
              <p className="mt-4 text-lg text-slate-600">Start with just what you need. You can add more later.</p>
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
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-3xl font-semibold tracking-tight">{plan.monthlyFee.split(" ")[0]}</span>
                            <span className="text-sm text-slate-400">{plan.monthlyFee.includes("/") ? plan.monthlyFee.slice(plan.monthlyFee.indexOf("/")) : ""}</span>
                          </div>
                          <div className="mt-1 text-xs text-slate-500">One-time setup {plan.setupFee}</div>
                          <ul className="mt-5 space-y-3 flex-1">
                            {plan.features.map((f) => (
                              <li key={f} className="flex gap-3 text-sm text-slate-700">
                                <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={waLink(`Hi TechWale! I want to start ${s.shortName} on the ${plan.name} plan (setup ${plan.setupFee}, ${plan.monthlyFee}).`)}
                            target="_blank"
                            rel="noreferrer"
                            className={`btn-arrow mt-6 inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${plan.recommended ? "bg-leaf hover:bg-[#095c42]" : "bg-ink hover:bg-leaf"}`}
                          >
                            Choose {plan.name} <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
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
