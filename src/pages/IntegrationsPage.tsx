import React from "react";
import { Link } from "react-router-dom";
import { integrationsData } from "@/data/integrations";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { ArrowRight, ShieldCheck, Cloud, Layers } from "lucide-react";

export const IntegrationsPage: React.FC = () => {
  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Architecture Ecosystem</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Standardized{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Tech Stack
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            We don't experiment on client budgets with unproven dependencies. We standardize on battle-tested frameworks, transactional databases, and scalable cloud APIs.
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

      {/* ─── 2. INTEGRATIONS BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-20 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}
        <div className="absolute top-1/4 -right-32 w-[650px] h-[650px] bg-gradient-to-bl from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -left-32 w-[650px] h-[650px] bg-gradient-to-tr from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

        {/* Categories */}
        <div className="space-y-16 relative z-10">
          {integrationsData.map((category) => (
            <div key={category.id} className="space-y-6">
              <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {category.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{category.description}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 font-semibold">
                  {category.tools.length} Primitives
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.tools.map((tool, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 shadow-xs hover:border-orange-300 hover:shadow-lg transition-all duration-300 p-6 rounded-xl space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">{tool.name}</h3>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-slate-50 text-slate-800 border border-slate-200">
                        {tool.badge}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cloud & Security Standards Banner */}
        <div className="p-8 sm:p-12 rounded-xl grid md:grid-cols-3 gap-8 bg-slate-50 border border-slate-200 shadow-2xs">
          <div className="space-y-2">
            <ShieldCheck className="w-5 h-5 text-orange-600" />
            <h4 className="text-sm font-bold text-slate-900">Row-Level Security (RLS)</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every database table is hardened with strict cryptographic policies preventing multi-tenant data leaks.
            </p>
          </div>
          <div className="space-y-2">
            <Cloud className="w-5 h-5 text-orange-600" />
            <h4 className="text-sm font-bold text-slate-900">High-Availability Hosting</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              AWS EC2 with auto-recovery, Supabase replicas, and global edge Vercel routing for zero downtime.
            </p>
          </div>
          <div className="space-y-2">
            <Layers className="w-5 h-5 text-orange-600" />
            <h4 className="text-sm font-bold text-slate-900">Zero Vendor Lock-in</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standard PostgreSQL and Node.js primitives allow easy migration to your own infrastructure anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
