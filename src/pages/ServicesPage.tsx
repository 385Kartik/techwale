import React, { useState } from "react";
import { Link } from "react-router-dom";
import { servicesData, ServiceItem } from "@/data/services";
import { ServiceDetailModal } from "@/components/ServiceDetailModal";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import {
  MessageSquare,
  Users,
  Workflow,
  Database,
  Globe,
  Bot,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Zap,
  Cpu
} from "lucide-react";

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const categories = [
    { id: "all", label: "All Platforms (7)" },
    { id: "whatsapp", label: "WhatsApp Suites" },
    { id: "crm", label: "Business CRM & ERP" },
    { id: "web", label: "Storefront & Web" },
    { id: "bot", label: "Automated Bots" },
    { id: "tool", label: "Browser Extensions" }
  ];

  const filteredServices = selectedCategory === "all"
    ? servicesData
    : servicesData.filter((s) => s.category === selectedCategory);

  const getServiceIcon = (service: ServiceItem) => {
    if (service.logo) {
      return <img src={service.logo} alt={service.shortName} className="w-full h-full object-contain" />;
    }
    switch (service.icon) {
      case "MessageSquare": return <MessageSquare className="w-6 h-6 text-emerald-600" />;
      case "Users": return <Users className="w-6 h-6 text-blue-600" />;
      case "Workflow": return <Workflow className="w-6 h-6 text-orange-600" />;
      case "Database": return <Database className="w-6 h-6 text-amber-600" />;
      case "Globe": return <Globe className="w-6 h-6 text-cyan-600" />;
      case "Bot": return <Bot className="w-6 h-6 text-rose-600" />;
      default: return <Zap className="w-6 h-6 text-orange-600" />;
    }
  };

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Numberwale Tech Catalog</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Proprietary Platforms &{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Services
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Every platform is production-ready, highly modular, and available as standalone deployments or interconnected multi-tenant suites with flat pricing.
          </p>

          {/* Filter Tabs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-white/90 backdrop-blur-sm text-slate-600 hover:text-orange-600 hover:bg-white border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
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

      {/* ─── 2. SERVICES CATALOG BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-16 overflow-hidden">
        {/* Soft Ambient Glow Orbs in Background to eliminate stark blank feeling */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -right-32 w-[600px] h-[600px] bg-gradient-to-bl from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

        {/* Services List with Images */}
        <div className="space-y-12 relative z-10">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="relative p-8 sm:p-12 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300 space-y-8 group"
            >
              {/* Top Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden ${
                      service.logo ? "p-1 bg-white border border-slate-200 shadow-2xs" : "bg-orange-50/70 border border-orange-100"
                    }`}>
                      {getServiceIcon(service)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {service.liveStatus}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-orange-50 text-orange-800 border border-orange-200">
                      {service.categoryLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <Link to={`/services/${service.id}`} className="hover:text-orange-600 transition-colors">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors">
                        {service.title}
                      </h2>
                    </Link>
                    <p className="text-sm font-semibold text-orange-600 mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Direct Actions: Dedicated Page + External Launch */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 shrink-0">
                  <Link
                    to={`/services/${service.id}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm tracking-wide shadow-xs transition-all cursor-pointer"
                  >
                    <span>View Dedicated Page</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </Link>

                  <a
                    href={service.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-xs transition-all cursor-pointer shadow-xs"
                  >
                    <span>{service.externalUrlLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs text-slate-500 hover:text-slate-800 transition-colors font-mono underline underline-offset-4 cursor-pointer"
                  >
                    Quick Tech Modal
                  </button>
                </div>
              </div>

              {/* Split Screen: Left Features/Tiers, Right Realistic Image Mockup */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                {/* Left Column: Features & Plans */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-3">
                      Highlighted Capabilities
                    </span>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-800 leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Available Tiers Box */}
                  <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                        Available Plans
                      </span>
                      <span className="text-[10px] font-mono text-orange-600 font-semibold">Flat Monthly SaaS</span>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-2">
                      {service.plans.map((p, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs flex flex-col justify-between"
                        >
                          <div>
                            <span className="font-bold text-slate-900 block">{p.name}</span>
                            <span className="text-[10px] text-slate-500 font-mono block">
                              Setup: {p.setupFee}
                            </span>
                          </div>
                          <div className="pt-2 mt-2 border-t border-slate-100">
                            <span className="font-extrabold text-slate-900 font-mono text-xs block">
                              {p.monthlyFee}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {service.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Actual Image Mockup with Ambient Halo */}
                <div className="lg:col-span-6">
                  <div className="relative group/mockup">
                    <div className="absolute -inset-3 bg-gradient-to-r from-orange-500/15 via-amber-400/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover/mockup:opacity-100 transition-opacity pointer-events-none" />
                    <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-md group-hover/mockup:border-orange-300 group-hover/mockup:shadow-xl bg-white transition-all">
                      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs select-none">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          </div>
                          <span className="text-[11px] text-slate-600 font-mono pl-2 truncate max-w-xs font-medium">
                            {service.previewSubtitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                          ● {service.previewMetric.val}
                        </span>
                      </div>

                      <div className="bg-white flex items-center justify-center p-3 sm:p-5 max-h-[400px] overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-auto max-h-[380px] object-contain rounded-lg shadow-2xs group-hover:scale-[1.01] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Calculator */}
        <div className="p-8 sm:p-12 rounded-xl bg-slate-950 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-xl">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white">
              Want a custom mix of these services?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Pick 2 or more services on our interactive calculator to automatically unlock 15% to 25% bundle discounts with 1-click WhatsApp quote generation.
            </p>
          </div>

          <Link
            to="/pricing?tab=calculator"
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-colors shrink-0 shadow-lg shadow-orange-500/20"
          >
            Open Custom Calculator →
          </Link>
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
