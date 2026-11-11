import React from "react";

import {
  integrationsData,
} from "@/data/integrations";
import {
  FluidGradientBackground,
} from "@/components/FluidGradientBackground";
import {
  ShieldCheck,
  Cloud,
  Layers,
} from "lucide-react";

export const IntegrationsPage: React.FC = () => {
  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-8 text-center w-full overflow-hidden bg-[#fff6ea]">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-[-0.03em] leading-[1.08]">
            Standardized{" "}
            <span className="font-display-serif text-[1.1em] text-orange-600">
              Tech Stack
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto">
            We don't experiment on client budgets with unproven dependencies. We standardize on battle-tested frameworks, transactional databases, and scalable cloud APIs.
          </p>
        </div>

      </section>

      {/* ─── 2. INTEGRATIONS BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-20 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}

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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.tools.map((tool, idx) => (
                  <div
                    key={idx}
                    className="bg-white ring-1 ring-black/5 hover:border-orange-300 hover:shadow-lg transition-all duration-300 p-6 rounded-xl space-y-3 group"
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
        <div className="p-8 sm:p-12 rounded-xl grid md:grid-cols-3 gap-8 bg-slate-50 border border-slate-200 ">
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
