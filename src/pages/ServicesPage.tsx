import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const categories = [
  { id: "all", label: "All platforms" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "crm", label: "CRM & ERP" },
  { id: "web", label: "Online store" },
  { id: "bot", label: "Bots & automation" },
  { id: "tool", label: "Tools" },
];

export const ServicesPage: React.FC = () => {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? servicesData : servicesData.filter((s) => s.category === cat);

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="relative -mt-[68px] sm:-mt-[72px] bg-[#fff6ea] overflow-hidden">
        <FluidGradientBackground />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-8 pt-36 sm:pt-44 pb-16 sm:pb-20 text-center">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.05]">
            Everything your business needs on{" "}
            <span className="font-display-serif text-[1.08em] text-orange-600">WhatsApp</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Seven ready-to-use platforms. Pick one to start, or combine them as you grow. Every plan is a flat monthly price with no per-user fees.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  cat === c.id ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:text-slate-900 ring-1 ring-black/5"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((s, i) => {
            const c = plainCopy[s.id] ?? defaultCopy;
            return (
              <Reveal key={s.id} delay={(i % 3) * 70} className="min-w-0">
                <Link
                  to={`/services/${s.id}`}
                  className="group flex flex-col h-full rounded-2xl bg-white ring-1 ring-black/5 overflow-hidden hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] transition-all duration-300"
                >
                  <div className={`${c.accent.soft} p-4 pb-0`}>
                    <div className="aspect-[16/10] overflow-hidden rounded-t-lg bg-white shadow-sm">
                      <img src={s.image} alt={s.shortName} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className={`text-sm font-semibold ${c.accent.text}`}>{s.categoryLabel}</span>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight">{s.shortName}</h2>
                    <p className="mt-2 text-slate-600 leading-relaxed flex-1">{c.short}</p>
                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="text-slate-500">
                        from <span className="font-semibold text-slate-900">{s.plans[0]?.monthlyFee}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold group-hover:text-orange-600 transition-colors">
                        Learn more <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="max-w-[1200px] mx-auto mt-16 rounded-2xl bg-stone-100 px-6 sm:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Not sure which one you need?</h2>
            <p className="mt-1 text-slate-600">Tell us about your team. We'll suggest the right setup, free of charge.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent("Hi Numberwale Tech Team! Can you help me choose the right platform?")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" /> Ask on WhatsApp
            </a>
            <Link to="/pricing" className="btn-arrow inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-900 text-sm font-semibold ring-1 ring-black/10 hover:bg-stone-50 transition-colors">
              Compare bundles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
