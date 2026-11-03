import React from "react";
import { useParams, Link } from "react-router-dom";
import { legalDocuments } from "@/data/legal";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { ArrowLeft } from "lucide-react";

export const LegalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const activeSlug = slug && legalDocuments[slug] ? slug : "privacy-policy";
  const doc = legalDocuments[activeSlug];

  const navSlugs = [
    { slug: "privacy-policy", title: "Privacy Policy" },
    { slug: "terms-and-conditions", title: "Terms & Conditions" },
    { slug: "refund-policy", title: "Refund Policy" },
    { slug: "service-level-agreement", title: "Service Level Agreement (SLA)" },
    { slug: "trust-and-safety", title: "Trust & Safety" }
  ];

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-white">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Legal Framework & Data Sovereignty</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Compliance &{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Policies
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Transparent commercial terms, privacy standards, and service level agreements governing all Numberwale Tech deployments.
          </p>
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

      {/* ─── 2. LEGAL PAGE BODY ─── */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-10">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="bg-white border border-slate-200 shadow-xs p-6 rounded-xl space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
                Policy Documents
              </h3>

              <div className="flex flex-col space-y-1.5">
                {navSlugs.map((item) => {
                  const isActive = activeSlug === item.slug;
                  return (
                    <Link
                      key={item.slug}
                      to={`/legal/${item.slug}`}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-slate-900 text-white font-semibold shadow-xs"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <span className="font-semibold text-slate-900 block">Trust Principle</span>
              <p className="leading-relaxed">
                At TechWale, we believe that we connect on trust, not on money. Your business records and code remain strictly yours.
              </p>
            </div>
          </div>

          {/* Legal Document Content */}
          <div className="lg:col-span-8 bg-white border border-slate-200 shadow-xs p-8 sm:p-12 rounded-xl space-y-8">
            <div className="border-b border-slate-200 pb-6 space-y-2">
              <div className="text-xs font-mono text-orange-600 font-semibold">
                Last Updated: {doc.lastUpdated}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {doc.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                {doc.summary}
              </p>
            </div>

            {/* Policy Sections */}
            <div className="space-y-8">
              {doc.sections.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900 tracking-wide">
                    {section.title}
                  </h2>
                  <div className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line pl-3.5 border-l-2 border-orange-500">
                    {section.body}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
              <span>Have legal inquiries?</span>
              <Link
                to="/contact"
                className="text-slate-900 hover:text-orange-600 font-semibold transition-colors"
              >
                Contact Legal Operations Desk →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
