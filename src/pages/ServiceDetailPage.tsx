import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { servicesData, ServiceItem } from "@/data/services";
import { serviceDetailsExtras } from "@/data/serviceDetailsExtras";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import {
  MessageSquare,
  Users,
  Workflow,
  Database,
  Globe,
  Bot,
  Zap,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Phone,
  Sparkles,
  ShieldCheck,
  Server,
  Layers,
  ChevronDown,
  ChevronUp,
  Share2,
  Check,
  Copy,
  Cpu,
  Clock,
  HelpCircle,
  BadgePercent,
  Code2,
  Sliders
} from "lucide-react";

interface ServiceDetailPageProps {
  serviceId?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId: propServiceId }) => {
  const { id: paramId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentId = propServiceId || paramId || "";

  const service = servicesData.find((s) => s.id === currentId);
  const extras = serviceDetailsExtras[currentId] || serviceDetailsExtras["teamwa"];

  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setOpenFaqIndex(0);
  }, [currentId]);

  if (!service) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mx-auto border border-orange-200">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Platform Not Found</h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          The requested sovereign platform entry does not exist or has been relocated.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-xs tracking-wider uppercase hover:bg-slate-800 transition-colors shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Platforms</span>
        </Link>
      </div>
    );
  }

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };


  const getWhatsAppBookUrl = (planName?: string, price?: string) => {
    const text = planName
      ? `Hi Numberwale Tech Team! I want to deploy "${service.title}" on the "${planName}" tier (${price}). Please share onboarding timeline and setup details.`
      : `Hi Numberwale Tech Team! I am interested in testing/deploying "${service.title}". Please share a live walkthrough and setup details.`;
    return `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const otherServices = servicesData.filter((s) => s.id !== service.id);

  return (
    <div className="w-full text-slate-900 bg-white pb-24">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-4xl mx-auto flex flex-col items-center">
          {/* Breadcrumb line inside hero */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-1">
            <Link to="/" className="hover:text-orange-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-orange-600 transition-colors">Platforms</Link>
            <span>/</span>
            <span className="font-bold text-slate-800">{service.shortName}</span>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {service.logo && (
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-white/95 backdrop-blur-md text-orange-800 border border-orange-200 flex items-center gap-1.5 shadow-2xs">
                <img src={service.logo} alt={service.shortName} className="w-4 h-4 object-contain rounded-xs" />
                <span>{service.shortName}</span>
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-orange-800 border border-orange-200 flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              {service.liveStatus}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/90 backdrop-blur-md text-orange-800 border border-orange-200 font-semibold">
              {service.categoryLabel}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-white/90 backdrop-blur-md text-slate-700 border border-slate-300 font-semibold">
              {service.badge}
            </span>
          </div>

          {/* Master Headline with Orange Highlight */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              {service.shortName}
            </span>{" "}
            <span className="text-slate-900">
              {service.title.includes("—") ? service.title.split("—")[1]?.trim() : ""}
            </span>
          </h1>

          <p className="text-base sm:text-lg font-medium text-slate-700 max-w-2xl mx-auto leading-relaxed">
            {service.tagline}
          </p>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {service.description}
          </p>

          {/* Action buttons in hero */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={getWhatsAppBookUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Deploy for Your Business</span>
            </a>

            <a
              href={service.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold text-xs sm:text-sm tracking-wide shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>{service.externalUrlLabel}</span>
              <ExternalLink className="w-4 h-4 text-orange-600" />
            </a>

            <button
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 bg-white/90 backdrop-blur-md hover:bg-white text-slate-700 transition-all cursor-pointer font-sans text-xs font-semibold shadow-2xs"
              title="Share service page"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-orange-600" />
                  <span className="text-orange-700">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Share</span>
                </>
              )}
            </button>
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

      {/* ─── 2. SHOWCASE & METRICS SECTION (RETINA BROWSER MOCKUP) ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-12 bg-white">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Metric Highlights & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Starting At</span>
                <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
                  {service.plans[0]?.monthlyFee || "Flexible"}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Live Benchmark</span>
                <span className="text-base sm:text-lg font-black text-orange-600 font-mono truncate block">
                  {service.previewMetric.val}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Setup Time</span>
                <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
                  &lt; 24 Hours
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Licensing</span>
                <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
                  Zero Per-Seat
                </span>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold block">
                Target Business Audience
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {service.targetAudience}
              </p>
            </div>

            {/* Tags Strip */}
            <div className="flex flex-wrap gap-1.5">
              {service.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Live Mockup Frame */}
          <div className="lg:col-span-7">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.10),0_2px_8px_rgba(0,0,0,0.03)] bg-white group transition-all duration-300">
              <div className="bg-slate-50/90 px-4 py-3 border-b border-slate-200/80 flex items-center justify-between text-xs select-none">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-[11px] text-slate-600 font-mono pl-2 truncate max-w-xs font-medium bg-white px-2.5 py-0.5 rounded border border-slate-200/80">
                    {service.previewSubtitle}
                  </span>
                </div>
                <a
                  href={service.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 flex items-center gap-1.5 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  <span>Test Running Console</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-white p-2 sm:p-4 flex items-center justify-center min-h-[320px] max-h-[500px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-auto max-h-[460px] object-contain rounded-lg group-hover:scale-[1.01] transition-transform duration-500"
                  loading="eager"
                />
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-mono">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-orange-600" />
                  <span>Architecture: {service.techStack.slice(0, 3).join(", ")}</span>
                </div>
                <span className="text-[11px] font-bold text-slate-900">{service.previewMetric.label}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2.5 END-TO-END WORKFLOW PIPELINE ARCHITECTURE ─── */}
      {extras.workflowSteps && extras.workflowSteps.length > 0 && (
        <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 bg-gradient-to-b from-white via-orange-50/15 to-white border-t border-slate-200">
          <div className="max-w-[1600px] mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                End-to-End Pipeline
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                How {service.shortName} Operates in Production
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                From raw input ingestion to database persistence and real-time dashboard sync — here is the exact architectural pipeline.
              </p>
            </div>

            {/* 5-Step Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
              {extras.workflowSteps.map((ws, wIdx) => (
                <div
                  key={wIdx}
                  className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all space-y-3 flex flex-col justify-between group relative"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 font-mono font-bold text-xs flex items-center justify-center border border-orange-200 group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-2xs">
                        {ws.step}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200/80">
                        {ws.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-orange-600 transition-colors">
                      {ws.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-[10px] font-mono text-orange-600 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span>Automated Sub-Process</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── 3. PROBLEM VS SOLUTION (THE PAIN VS THE SUPERPOWER) ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
              Operational Contrast
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Why Modern Businesses Choose {service.shortName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              See how your daily operations transform when you eliminate legacy manual overheads and switch to sovereign automation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Without System (The Pain) */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold border border-red-200">
                  <XCircle className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Without {service.shortName}</h3>
                  <span className="text-xs text-slate-500 font-mono">The Traditional Operational Bottleneck</span>
                </div>
              </div>

              <div className="space-y-4">
                {extras.painPoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-red-50 text-red-600 border border-red-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✕
                    </div>
                    <p className="leading-relaxed">{item.without}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* With System (The Superpower) */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold border border-orange-200">
                  <CheckCircle2 className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">With {service.shortName}</h3>
                  <span className="text-xs text-orange-700 font-mono font-semibold">The Sovereign Automation Advantage</span>
                </div>
              </div>

              <div className="space-y-4">
                {extras.painPoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                    <div className="w-5 h-5 rounded-full bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <p className="leading-relaxed font-medium">{item.with}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ─── 4. KEY CAPABILITIES (IN-DEPTH FEATURES GRID) ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                Engineering Deep-Dive
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1">
                Core Capabilities & Feature Specs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-xl leading-relaxed">
                Engineered for high throughput, commercial stability, and seamless day-to-day team operations.
              </p>
            </div>

            <div className="text-xs font-mono text-slate-500 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 self-start md:self-auto">
              Stack: {service.techStack.join(" · ")}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feat, idx) => {
              const parts = feat.split(":");
              const title = parts.length > 1 ? parts[0] : `Capability ${idx + 1}`;
              const desc = parts.length > 1 ? parts.slice(1).join(":") : feat;

              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                      0{idx + 1}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {desc.trim()}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-mono text-orange-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
                    <span>Production Ready</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* ─── 5. TURNKEY DELIVERABLES & ARCHITECTURE ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: What You Get When You Deploy */}
            <div className="lg:col-span-7 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                  Turnkey Deployment
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                  What We Deliver To Your Team
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  No complex manual setup required. Our team provisions, hardens, and tests your platform end-to-end.
                </p>
              </div>

              <div className="space-y-3.5">
                {service.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                      {deliv}
                    </span>
                  </div>
                ))}
              </div>

              {/* Architecture Notes Box */}
              <div className="p-5 rounded-xl bg-slate-900 text-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-orange-400 font-bold uppercase tracking-wider">
                  <Server className="w-4 h-4 text-orange-400" />
                  <span>Architecture & Data Security</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {service.architectureNotes}
                </p>
              </div>
            </div>

            {/* Right: Who is this for & Key Stats */}
            <div className="lg:col-span-5 space-y-6">
              {/* Target Audience Box */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                  Target Audience
                </span>
                <h4 className="text-xl font-bold text-slate-900">
                  Engineered For Commercial Operations
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {service.targetAudience}
                </p>

                <div className="space-y-3 pt-2">
                  {extras.useCases.map((uc, uIdx) => (
                    <div key={uIdx} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{uc.title}</span>
                        <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-orange-100 text-orange-800 font-semibold">
                          {uc.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {uc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deployment SLA Guarantee */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-800 shadow-md">
                <div className="flex items-center gap-2 text-xs font-mono text-orange-400 font-bold">
                  <ShieldCheck className="w-4 h-4 text-orange-400" />
                  <span>Production SLA & Uptime Guarantee</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every platform deployment includes automated health supervisors, daily database snapshots, SSL certification, and dedicated WhatsApp support from our Mumbai engineering hub.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Specifications 6-Item Grid */}
          {extras.techSpecs && extras.techSpecs.length > 0 && (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                  Architectural Matrix
                </span>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
                  In-Depth Technical Specifications
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {extras.techSpecs.map((spec, sIdx) => (
                  <div key={sIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <span className="text-[11px] font-mono uppercase text-slate-400 font-semibold block">
                      {spec.label}
                    </span>
                    <span className="text-sm font-bold text-slate-900 font-mono block">
                      {spec.value}
                    </span>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── 6. TRANSPARENT PRICING & PLANS ─── */}
      <section id="pricing-plans" className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
              Transparent Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Plans & Deployment Tiers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Flat infrastructure rates. Zero per-user licensing taxes. Upgrade or cancel anytime.
            </p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {service.plans.map((plan, pIdx) => {
              const isRec = plan.recommended;

              return (
                <div
                  key={pIdx}
                  className={`p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 relative ${
                    isRec
                      ? "bg-white border-2 border-orange-500 shadow-xl ring-2 ring-orange-500/10"
                      : "bg-white border border-slate-200 shadow-xs hover:shadow-md"
                  }`}
                >
                  {isRec && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-orange-600 text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm">
                      Most Popular Tier
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Plan Header */}
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">
                          {plan.monthlyFee.split(" ")[0]}
                        </span>
                        <span className="text-xs font-mono text-slate-500 uppercase font-semibold">
                          {plan.periodLabel || "/month"}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-mono text-slate-500">
                        One-time Setup: <span className="font-bold text-slate-700">{plan.setupFee}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                        Included in this tier:
                      </span>
                      {plan.features.map((item, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Plan Action CTA */}
                  <div className="pt-8">
                    <a
                      href={getWhatsAppBookUrl(plan.name, plan.monthlyFee)}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                        isRec
                          ? "bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20"
                          : "bg-slate-900 hover:bg-slate-800 text-white"
                      }`}
                    >
                      <span>Deploy {plan.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 7. FREQUENTLY ASKED QUESTIONS (ACCORDION) ─── */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-10 py-16 border-t border-slate-200/80">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Got Questions About {service.shortName}?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Clear, honest answers to common technical and operational onboarding inquiries.
          </p>
        </div>

        <div className="space-y-3">
          {extras.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-orange-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 8. EXPLORE OTHER PLATFORMS STRIP ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-[1600px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-600 font-bold">
                Related Platforms
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                Explore More Sovereign Engines
              </h3>
            </div>

            <Link
              to="/services"
              className="text-xs font-mono font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 uppercase tracking-wider"
            >
              <span>View All 7 Platforms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.slice(0, 3).map((os) => (
              <Link
                key={os.id}
                to={`/services/${os.id}`}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-50 text-orange-800 font-bold border border-orange-200">
                      {os.badge}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{os.categoryLabel}</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {os.shortName}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {os.tagline}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-900">{os.plans[0]?.monthlyFee}</span>
                  <span className="text-orange-600 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. BOTTOM CONVERSION CTA BANNER ─── */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16">
        <div className="max-w-[1600px] mx-auto p-8 sm:p-14 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left shadow-xl w-full">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-orange-500/20 text-orange-400 border border-orange-500/30">
              Ready to Upgrade?
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Deploy {service.shortName} in under 24 hours
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Have questions about integrations or custom requirements? Our Mumbai engineering team is available on WhatsApp to walk through live demos and configure your private workspace.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={getWhatsAppBookUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm text-center shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={`tel:${companyContact.phonePrimary.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 text-center transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-slate-300" />
              <span>Call Us Direct</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
