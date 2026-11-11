import React from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { Link } from "react-router-dom";
import { bundledPackages } from "@/data/pricing";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { FAQAccordion } from "@/components/FAQAccordion";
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

const faqs = [
  {
    question: "Are there any hidden per-seat or per-agent fees?",
    answer:
      "No. Many tools charge ₹1,500 to ₹3,000 per user every month. TechWale plans are a flat monthly price, so you can add your whole team on supported plans at no extra per-seat cost.",
  },
  {
    question: "Who pays for official WhatsApp conversation charges?",
    answer:
      "Meta charges a small fee per conversation for the official WhatsApp Business API. You pay it directly to Meta with no markup from us. Tools that link phones by QR code, like TeamWA and our vendor bots, have no per-message charges.",
  },
  {
    question: "Can I try VendorFlow or WaveConnect before paying?",
    answer:
      "Yes. We offer a 7-day risk-free trial for VendorFlow and WaveConnect, so you can see automatic stock updates and shared chat routing for yourself.",
  },
  {
    question: "How fast will we be live?",
    answer: "Usually within 24 to 48 hours from the day you confirm your order.",
  },
  {
    question: "Is there a discount for paying yearly?",
    answer:
      "Yes. Every annual plan comes with 2 months free. You pay for 10 months and get 12 months of hosting and maintenance.",
  },
];

export const PricingPage: React.FC = () => {
  return (
    <div className="w-full bg-white text-slate-900">
      {/* ═══════ HERO ═══════ */}
      <section className="relative -mt-[68px] sm:-mt-[72px] bg-[#fff6ea] overflow-hidden">
        <FluidGradientBackground />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-8 pt-36 sm:pt-44 pb-16 sm:pb-20 text-center">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.05]">
            Simple, flat pricing. <span className="font-display-serif text-[1.08em] text-orange-600">No surprises.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            One monthly price per plan, however many people use it. Pick a ready-made bundle, or choose just the platforms you need.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a href="#bundles" className="text-slate-900 underline underline-offset-4 decoration-stone-300 hover:decoration-orange-500">Bundles</a>
            <a href="#platforms" className="text-slate-900 underline underline-offset-4 decoration-stone-300 hover:decoration-orange-500">Individual platforms</a>
            <a href="#faq" className="text-slate-900 underline underline-offset-4 decoration-stone-300 hover:decoration-orange-500">FAQ</a>
          </div>
        </div>
      </section>

      {/* ═══════ BUNDLES ═══════ */}
      <section id="bundles" className="px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">All-in-one bundles</h2>
              <p className="mt-4 text-lg text-slate-500">Several platforms already connected, set up for you in 24–48 hours.</p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {bundledPackages.map((pack, i) => (
              <Reveal key={pack.id} delay={i * 70} className="min-w-0">
                <div className={`h-full flex flex-col rounded-2xl p-8 ${pack.popular ? "bg-orange-50/70 shadow-[0_20px_50px_-25px_rgba(234,88,12,0.35)]" : "bg-white ring-1 ring-black/5"}`}>
                  <span className={`text-sm font-semibold ${pack.popular ? "text-orange-600" : "text-slate-500"}`}>{pack.badge}</span>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight">{pack.name}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pack.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-tight">{pack.monthlyFee.split(" ")[0]}</span>
                    <span className="text-sm text-slate-400">/ month</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">One-time setup {pack.setupFee}</div>
                  {pack.annualSavingsNote && <div className="mt-2 text-xs font-medium text-orange-600">{pack.annualSavingsNote}</div>}

                  <ul className="mt-6 pt-6 border-t border-black/5 space-y-3 flex-1">
                    {pack.includedServices.map((m) => (
                      <li key={m.serviceName} className="flex gap-2.5 text-sm">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} />
                        <span className="text-slate-700">
                          <span className="font-medium">{m.serviceName}</span>
                          <span className="text-slate-400"> · {m.tier}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(`Hi TechWale! I want to deploy the "${pack.name}" (${pack.setupFee} setup, ${pack.monthlyFee}). Please proceed.`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn-arrow mt-8 inline-flex items-center justify-center gap-2 py-3.5 rounded-lg text-sm font-semibold text-white transition-colors ${pack.popular ? "bg-orange-600 hover:bg-orange-700" : "bg-slate-900 hover:bg-orange-600"}`}
                  >
                    {pack.ctaText} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* comparison */}
          <Reveal className="mt-16">
            <h3 className="text-2xl font-semibold tracking-tight">Compare the bundles</h3>
            <div className="mt-6 overflow-x-auto rounded-xl ring-1 ring-black/5">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="bg-stone-50 text-slate-500">
                    <th className="py-3.5 px-5 font-semibold">What you get</th>
                    <th className="py-3.5 px-5 font-semibold">Starter</th>
                    <th className="py-3.5 px-5 font-semibold text-orange-600">Trader</th>
                    <th className="py-3.5 px-5 font-semibold">Power Suite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {comparisonRows.map((r) => (
                    <tr key={r.feature}>
                      <td className="py-3.5 px-5 font-medium text-slate-900">{r.feature}</td>
                      <td className="py-3.5 px-5 text-slate-600">{r.starter}</td>
                      <td className="py-3.5 px-5 text-slate-900 bg-orange-50/50">{r.dealer}</td>
                      <td className="py-3.5 px-5 text-slate-600">{r.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INDIVIDUAL PLATFORMS, ONE AFTER ANOTHER ═══════ */}
      <section id="platforms" className="bg-[#fff6ea] px-4 sm:px-8 py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">Or choose one platform</h2>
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
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-orange-600 transition-colors shrink-0"
                      >
                        See how it works <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className={`mt-8 grid grid-cols-1 gap-4 ${s.plans.length >= 3 ? "md:grid-cols-3" : s.plans.length === 2 ? "md:grid-cols-2" : ""}`}>
                      {s.plans.map((plan) => (
                        <div
                          key={plan.name}
                          className={`flex flex-col rounded-xl p-6 ${plan.recommended ? "bg-orange-50/70" : "bg-stone-50"}`}
                        >
                          {plan.recommended && <span className="text-xs font-semibold text-orange-600 mb-1">Most popular</span>}
                          <h4 className="text-lg font-semibold">{plan.name}</h4>
                          <div className="mt-3 flex items-baseline gap-1.5">
                            <span className="text-3xl font-semibold tracking-tight">{plan.monthlyFee.split(" ")[0]}</span>
                            <span className="text-sm text-slate-400">{plan.monthlyFee.includes("/") ? plan.monthlyFee.slice(plan.monthlyFee.indexOf("/")) : ""}</span>
                          </div>
                          <div className="mt-1 text-xs text-slate-500">One-time setup {plan.setupFee}</div>
                          <ul className="mt-5 space-y-2.5 flex-1">
                            {plan.features.map((f) => (
                              <li key={f} className="flex gap-2.5 text-sm text-slate-700">
                                <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={waLink(`Hi TechWale! I want to start ${s.shortName} on the ${plan.name} plan (setup ${plan.setupFee}, ${plan.monthlyFee}).`)}
                            target="_blank"
                            rel="noreferrer"
                            className={`btn-arrow mt-6 inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${plan.recommended ? "bg-orange-600 hover:bg-orange-700" : "bg-slate-900 hover:bg-orange-600"}`}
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
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-center">Frequently asked questions</h2>
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="px-4 sm:px-8 pb-24">
        <div className="max-w-[1200px] mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white px-6 sm:px-16 py-14 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-2xl mx-auto">Not sure which plan fits?</h2>
          <p className="mt-4 text-lg text-white/85 max-w-xl mx-auto">Tell us about your team and we will suggest the right setup, free of charge.</p>
          <a
            href={waLink("Hi TechWale! Can you help me choose the right plan?")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
