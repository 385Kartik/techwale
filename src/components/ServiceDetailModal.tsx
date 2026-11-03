import React, { useEffect, useState } from "react";
import { ServiceItem } from "@/data/services";
import { companyContact } from "@/data/company";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageCircle,
  Copy,
  Check
} from "lucide-react";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
  const [activeTab, setActiveTab] = useState<"features" | "pricing" | "tech">("features");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (service) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(service.externalUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const whatsappInquiryUrl = `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Numberwale Tech team! I am interested in testing/onboarding "${service.title}". Please share details and setup availability.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md transition-all animate-in fade-in duration-200">
      {/* Modal Surface */}
      <div 
        className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Banner */}
        <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200 relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer border border-slate-200 shadow-xs"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
              {service.liveStatus}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-orange-50 text-orange-800 border border-orange-200/80">
              {service.categoryLabel}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
              {service.badge}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            {service.logo && (
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-2xs p-1 shrink-0 overflow-hidden flex items-center justify-center">
                <img src={service.logo} alt={service.shortName} className="w-full h-full object-contain" />
              </div>
            )}
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {service.title}
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
            {service.tagline}
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <a
              href={service.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-orange-500/20 transition-all cursor-pointer"
            >
              <span>{service.externalUrlLabel}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-xs transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-mono transition-colors cursor-pointer"
              title="Copy link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? "Copied" : "Copy URL"}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 sm:px-8 border-b border-slate-100 bg-slate-50/60">
          <button
            onClick={() => setActiveTab("features")}
            className={`py-3.5 px-4 text-xs font-mono uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === "features"
                ? "border-orange-600 text-orange-600 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            Live Showcase & Features
          </button>
          <button
            onClick={() => setActiveTab("pricing")}
            className={`py-3.5 px-4 text-xs font-mono uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === "pricing"
                ? "border-orange-600 text-orange-600 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            Pricing Tiers ({service.plans.length} Plans)
          </button>
          <button
            onClick={() => setActiveTab("tech")}
            className={`py-3.5 px-4 text-xs font-mono uppercase tracking-wider font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === "tech"
                ? "border-orange-600 text-orange-600 font-bold"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            Architecture & Specs
          </button>
        </div>

        {/* Tab Content (Scrollable) */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1 text-slate-900">
          {activeTab === "features" && (
            <div className="space-y-8">
              {/* Actual Image Showcase Window */}
              {service.image && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 group">
                  {/* Browser Bar */}
                  <div className="bg-[#1f2430] px-4 py-2.5 border-b border-slate-700/80 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] text-slate-300 font-mono pl-2">
                        {service.previewSubtitle}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 border border-orange-200">
                      ● {service.previewMetric?.val || "Production Active"}
                    </span>
                  </div>

                  {/* Image Display */}
                  <div className="bg-slate-950 flex items-center justify-center p-2 sm:p-4 max-h-[460px] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-auto max-h-[420px] object-contain rounded-lg shadow-md"
                      loading="eager"
                    />
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-2">
                  System Overview
                </h4>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-3">
                  Core Capabilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-800 leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-3">
                  What You Receive (Deliverables)
                </h4>
                <ul className="space-y-2">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                      <Zap className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80">
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-orange-950 block mb-1">
                  Ideal For:
                </span>
                <p className="text-xs sm:text-sm text-orange-950 leading-relaxed">
                  {service.targetAudience}
                </p>
              </div>
            </div>
          )}

          {activeTab === "pricing" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-1">
                  Available Tiers for {service.shortName}
                </h4>
                <p className="text-xs text-slate-500">
                  Affordable setup fee with flat recurring monthly maintenance. Zero per-seat license taxes.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {service.plans.map((plan, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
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
                      <h5 className="text-base font-bold text-slate-900">{plan.name}</h5>
                      <div className="mt-3 pb-3 border-b border-slate-100">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-slate-900 tracking-tight">{plan.monthlyFee}</span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                          Setup: <span className="text-slate-900 font-semibold">{plan.setupFee}</span> (one-time)
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {plan.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-tight">
                            <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                        `Hi Numberwale Tech! I want to deploy "${service.shortName} - ${plan.name} Plan". Setup: ${plan.setupFee}, Monthly: ${plan.monthlyFee}. Please proceed.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-6 w-full py-2.5 rounded-xl font-semibold text-xs tracking-wider uppercase text-center block transition-all ${
                        plan.recommended
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md shadow-orange-500/20"
                          : "bg-slate-950 hover:bg-slate-800 text-white"
                      }`}
                    >
                      Choose {plan.name}
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between flex-wrap gap-4 text-xs text-slate-600">
                <span>Combine 2 or more services to receive an automated <strong className="text-orange-600">15% to 25% bundle discount</strong>!</span>
                <span className="font-mono text-orange-600 font-semibold">2 Months Free on Annual Subscriptions</span>
              </div>
            </div>
          )}

          {activeTab === "tech" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-2">
                  Engine Architecture
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {service.architectureNotes}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-slate-100 text-slate-800 border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 text-white space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-bold tracking-tight">Direct External Access & API Endpoints</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every Numberwale Tech service exposes REST webhooks or direct browser interfaces. You can integrate this service seamlessly into your existing CRM, database, or WhatsApp bot channels.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={service.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs tracking-wide transition-all shadow-md shadow-orange-500/20"
                  >
                    <span>Open Live Platform</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] font-mono text-slate-400 truncate max-w-sm">
                    {service.externalUrl}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="font-mono">Numberwale Tech · Sovereign SaaS Suite</span>
          <button
            onClick={onClose}
            className="text-slate-900 hover:text-orange-600 hover:underline font-semibold cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
