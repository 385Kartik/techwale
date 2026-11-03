import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { bundledPackages } from "@/data/pricing";
import { servicesData, ServiceItem } from "@/data/services";
import { companyContact } from "@/data/company";
import { PricingCalculator } from "@/components/PricingCalculator";
import { ServiceDetailModal } from "@/components/ServiceDetailModal";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import {
  Check,
  X,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CreditCard,
  Sparkles,
  Layers,
  CheckCircle2,
  HelpCircle,
  MessageCircle
} from "lucide-react";

export const PricingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "calculator"
    ? "calculator"
    : searchParams.get("tab") === "modular"
    ? "modular"
    : "bundles";

  const [activeTab, setActiveTab] = useState<"bundles" | "modular" | "calculator">(initialTab);
  const [selectedModularService, setSelectedModularService] = useState<string>("teamwa");
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const currentService = servicesData.find((s) => s.id === selectedModularService) || servicesData[0];

  const comparisonRows = [
    { feature: "Customer Website / Storefront", starter: "Basic React Catalog", dealer: "Add-on Available", enterprise: "Pro E-Commerce (Numberwale Spec)" },
    { feature: "Operations CRM & Invoicing", starter: "Basic Lead CRM", dealer: "Plus Operations CRM", enterprise: "Full Enterprise ERP (TDS/GST)" },
    { feature: "WaveConnect WhatsApp Team Inbox", starter: "Basic (2 Agents)", dealer: "Plus (4-5 Agents)", enterprise: "Pro (15 Agents, Unlimited Teams)" },
    { feature: "TeamWA Multi-Phone Employee & Call Monitor", starter: "Add-on Available", dealer: "Plus (4-6 Phones Included)", enterprise: "Pro (Up to 15 Phones Included)" },
    { feature: "VendorFlow WhatsApp Stock Bot", starter: "Add-on Available", dealer: "Standard (AI + Excel Upload)", enterprise: "Pro Suite (Automated PDF Ledgers)" },
    { feature: "Customer 24/7 AI Sales Bot", starter: "Basic Menu Greetings", dealer: "Add-on Available", enterprise: "Groq/LLaMA-3 Autonomous Agent" },
    { feature: "Cloud Hosting, Edge CDN & SSL", starter: "Included", dealer: "Included", enterprise: "Included (High-Availability)" },
    { feature: "Automated Daily Database Backups", starter: "Included", dealer: "Included", enterprise: "Included (Zero-Loss Recovery)" },
    { feature: "Direct WhatsApp Senior Engineer Support", starter: "Standard SLA", dealer: "Priority SLA", enterprise: "Dedicated Principal Architect" }
  ];

  const faqs = [
    {
      q: "Are there any hidden per-seat or per-agent software fees?",
      a: "No! Unlike traditional SaaS platforms that charge ₹1,500 to ₹3,000 per user every month, TechWale offers flat monthly plans. You can onboard your entire team on supported tiers at no extra per-seat license cost."
    },
    {
      q: "Who pays for official Meta WhatsApp Cloud API conversations?",
      a: "Meta charges a small per-conversation fee (paise per conversation) for official WhatsApp Business Cloud API messages. This is paid directly from your Facebook Business credit card with zero markup from us. For unofficial Baileys-based employee monitors and vendor bots, there are zero per-message charges."
    },
    {
      q: "Can I try the VendorFlow Gateway or WaveConnect before paying?",
      a: "Yes! We offer a 7-day risk-free test trial for the VendorFlow Gateway bot and WaveConnect platform so you can experience automated WhatsApp stock ingestion and shared chat routing firsthand."
    },
    {
      q: "How fast will our systems be deployed and live?",
      a: "Because all our platforms are containerized and multi-tenant ready, standard onboarding takes less than 24 to 48 hours from confirming your order."
    },
    {
      q: "What discount do I get if I pay annually upfront?",
      a: "Every annual subscription comes with 2 months completely free (you pay for 10 months and get 12 months of high-speed cloud hosting and system maintenance)."
    }
  ];

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Transparent Predictable Pricing</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Commercial Plans &{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Packages
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Affordable setup fees with predictable flat monthly maintenance. Zero punitive per-seat licenses.
          </p>

          {/* 3-Way Tab Switch */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex p-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-xs gap-1">
              <button
                onClick={() => setActiveTab("bundles")}
                className={`px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  activeTab === "bundles"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                1. All-in-One Packs
              </button>
              <button
                onClick={() => setActiveTab("modular")}
                className={`px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  activeTab === "modular"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                2. Modular Services
              </button>
              <button
                onClick={() => setActiveTab("calculator")}
                className={`px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  activeTab === "calculator"
                    ? "bg-orange-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-orange-600"
                }`}
              >
                3. Custom Calculator
              </button>
            </div>
          </div>
        </div>

        {/* ─── Architectural Curved Bottom Border Divider ─── */}
        <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 sm:h-10 lg:h-14 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,25 C480,90 960,90 1440,25"
              stroke="#fb923c"
              strokeWidth="2"
              fill="none"
              className="opacity-75"
            />
            <path
              d="M0,25 C480,90 960,90 1440,25 L1440,90 L0,90 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ─── 2. PRICING CONTENT BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-20 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}
        <div className="absolute top-1/4 -right-32 w-[650px] h-[650px] bg-gradient-to-bl from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -left-32 w-[650px] h-[650px] bg-gradient-to-tr from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

      {/* ─── TAB 1: ALL-IN-ONE BUNDLES ─── */}
      {activeTab === "bundles" && (
        <div className="space-y-16 animate-in fade-in duration-300 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {bundledPackages.map((pack) => (
              <div key={pack.id} className="relative flex flex-col">
                {pack.popular && (
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500/25 via-amber-500/20 to-orange-500/25 rounded-2xl blur-lg pointer-events-none" />
                )}
                <div
                  className={`p-8 rounded-xl border flex flex-col justify-between transition-all duration-300 relative flex-1 ${
                    pack.popular
                      ? "bg-white border-2 border-orange-500 shadow-xl ring-2 ring-orange-500/10"
                      : "bg-white border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  {pack.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest shadow-md">
                      ★ Most Popular Deal
                    </div>
                  )}

                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">
                      {pack.badge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      {pack.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {pack.tagline}
                    </p>

                    <div className="my-6 py-5 border-y border-slate-100 space-y-1">
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                        {pack.monthlyFee}
                      </span>
                      <div className="text-xs font-mono text-slate-500">
                        Setup Fee: <strong className="text-slate-900">{pack.setupFee}</strong> (one-time)
                      </div>
                      {pack.annualSavingsNote && (
                        <div className="text-[11px] font-mono text-orange-600 font-semibold pt-1">
                          {pack.annualSavingsNote}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold block">
                        Included Engines:
                      </span>
                      <div className="space-y-2">
                        {pack.includedServices.map((inc, iIdx) => (
                          <div key={iIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                              <span>{inc.serviceName}</span>
                              <span className="text-[10px] font-mono text-orange-600">{inc.tier}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                              {inc.details}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-8">
                    <a
                      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                        `Hi TechWale! I want to deploy the "${pack.name}" (${pack.setupFee} setup, ${pack.monthlyFee}). Please proceed.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-center block transition-all cursor-pointer ${
                        pack.popular
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/25"
                          : "bg-slate-950 hover:bg-slate-800 text-white"
                      }`}
                    >
                      {pack.ctaText}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Feature Comparison Table */}
          <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              Detailed Package Comparison Matrix
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-mono uppercase">
                    <th className="py-3 px-4 font-bold">Platform Capability</th>
                    <th className="py-3 px-4 font-bold">Starter Pack</th>
                    <th className="py-3 px-4 font-bold text-orange-600">Trader Pack ★</th>
                    <th className="py-3 px-4 font-bold">Power Suite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">{row.feature}</td>
                      <td className="py-3 px-4 text-slate-600">{row.starter}</td>
                      <td className="py-3 px-4 font-medium text-orange-950 bg-orange-50/50">{row.dealer}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: MODULAR SERVICES (A-LA-CARTE) ─── */}
      {activeTab === "modular" && (
        <div className="space-y-12 animate-in fade-in duration-300">
          {/* Sub-selector for the services */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {servicesData.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedModularService(s.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  selectedModularService === s.id
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/20"
                    : "bg-white text-slate-600 hover:text-orange-600 border border-slate-200"
                }`}
              >
                {s.logo && (
                  <img src={s.logo} alt={s.shortName} className="w-4 h-4 object-contain rounded-xs" />
                )}
                <span>{s.shortName}</span>
              </button>
            ))}
          </div>

          {/* Current Modular Service Card */}
          <div className="p-8 sm:p-10 rounded-xl bg-white border border-slate-200 shadow-xs space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {currentService.logo && (
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 shadow-2xs p-0.5 overflow-hidden flex items-center justify-center">
                      <img src={currentService.logo} alt={currentService.shortName} className="w-full h-full object-contain" />
                    </div>
                  )}
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-orange-50 text-orange-800 font-bold inline-block border border-orange-200">
                    {currentService.categoryLabel}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {currentService.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  {currentService.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={currentService.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-orange-500/20"
                >
                  <span>Launch Live Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setActiveModalService(currentService)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-800 text-xs font-semibold border border-slate-200"
                >
                  Full Specs
                </button>
              </div>
            </div>

            {/* Visual Preview Bar */}
            {currentService.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
                <div className="bg-slate-100/90 px-4 py-2 border-b border-slate-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[11px] text-slate-600 font-mono pl-2 font-medium">
                      {currentService.previewSubtitle}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-800 font-bold bg-slate-200 px-2 py-0.5 rounded border border-slate-300">
                    ● {currentService.previewMetric.val}
                  </span>
                </div>
                <div className="p-3 bg-white flex justify-center max-h-64 overflow-hidden">
                  <img
                    src={currentService.image}
                    alt={currentService.title}
                    className="h-56 w-auto object-contain rounded"
                  />
                </div>
              </div>
            )}

            {/* Plans Grid for This Service */}
            <div className="grid sm:grid-cols-3 gap-6">
              {currentService.plans.map((plan, pIdx) => (
                <div
                  key={pIdx}
                  className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                    plan.recommended
                      ? "bg-white border-orange-500 shadow-md ring-2 ring-orange-500/20"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div>
                    {plan.recommended && (
                      <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-widest bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold mb-2">
                        Recommended
                      </span>
                    )}
                    <h4 className="text-lg font-bold text-slate-900">{plan.name}</h4>

                    <div className="my-4 py-3 border-y border-slate-100">
                      <span className="text-2xl font-black text-slate-900 font-mono">
                        {plan.monthlyFee}
                      </span>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                        Setup: <strong className="text-slate-900">{plan.setupFee}</strong> (one-time)
                      </div>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-600">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                      `Hi TechWale! I want to deploy ${currentService.shortName} (${plan.name} Plan). Setup: ${plan.setupFee}, Monthly: ${plan.monthlyFee}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-6 w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-center block ${
                      plan.recommended
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md shadow-orange-500/20"
                        : "bg-slate-950 text-white hover:bg-slate-800"
                    }`}
                  >
                    Select {plan.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 3: CUSTOM CALCULATOR ─── */}
      {activeTab === "calculator" && (
        <div className="animate-in fade-in duration-300">
          <PricingCalculator />
        </div>
      )}

      {/* ─── FAQS SECTION ─── */}
      <div className="max-w-4xl mx-auto space-y-8 pt-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
            Frequently Asked Questions
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Everything You Need to Know
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-orange-600 shrink-0" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
      />
    </div>
  );
};
