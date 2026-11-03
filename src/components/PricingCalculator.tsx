import React, { useState, useMemo } from "react";
import { calculatorModules } from "@/data/pricing";
import { companyContact } from "@/data/company";
import {
  Check,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Percent,
  Layers,
  Zap,
  HelpCircle
} from "lucide-react";

export const PricingCalculator: React.FC = () => {
  // Store selected option ID for each module
  const [selections, setSelections] = useState<Record<string, string>>({
    storefront: "web-basic",
    crm: "crm-basic",
    waveconnect: "wc-plus",
    teamwa: "none",
    vendorflow: "none",
    bot: "none"
  });

  const handleSelect = (moduleId: string, optionId: string) => {
    setSelections((prev) => ({
      ...prev,
      [moduleId]: optionId
    }));
  };

  const calculation = useMemo(() => {
    let rawSetup = 0;
    let rawMonthly = 0;
    let selectedCount = 0;
    const selectedItemsSummary: string[] = [];

    calculatorModules.forEach((mod) => {
      const selectedOptId = selections[mod.id] || "none";
      const option = mod.options.find((o) => o.id === selectedOptId);

      if (option && option.id !== "none") {
        rawSetup += option.setupPrice;
        rawMonthly += option.monthlyPrice;
        selectedCount += 1;
        selectedItemsSummary.push(`${mod.title.split(". ")[1] || mod.title} (${option.label})`);
      }
    });

    // Discount tiers
    let discountPercent = 0;
    if (selectedCount === 2) {
      discountPercent = 15;
    } else if (selectedCount >= 3) {
      discountPercent = 25;
    }

    const setupDiscount = Math.round((rawSetup * discountPercent) / 100);
    const monthlyDiscount = Math.round((rawMonthly * discountPercent) / 100);

    const finalSetup = rawSetup - setupDiscount;
    const finalMonthly = rawMonthly - monthlyDiscount;

    // Annual pre-pay (10 months cost for 12 months)
    const annualLumpSum = finalMonthly * 10;
    const annualSavings = finalMonthly * 2;

    return {
      rawSetup,
      rawMonthly,
      selectedCount,
      discountPercent,
      setupDiscount,
      monthlyDiscount,
      finalSetup,
      finalMonthly,
      annualLumpSum,
      annualSavings,
      selectedItemsSummary
    };
  }, [selections]);

  const whatsappQuoteUrl = useMemo(() => {
    const text = `Hi Numberwale Tech! I customized a software bundle on your calculator:\n\n` +
      `📦 Selected Services (${calculation.selectedCount}):\n` +
      calculation.selectedItemsSummary.map((s, i) => `${i + 1}. ${s}`).join("\n") +
      `\n\n💰 Discount Applied: ${calculation.discountPercent}% OFF\n` +
      `⚡ Net Setup Fee: ₹${calculation.finalSetup.toLocaleString()}\n` +
      `🔄 Net Monthly Subscription: ₹${calculation.finalMonthly.toLocaleString()} / mo\n\n` +
      `Please confirm setup schedule and deployment details.`;

    return `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [calculation]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-10 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-100 pb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono uppercase tracking-wider font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Modular Calculator</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Build Your Custom Numberwale Tech Suite
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Select only the exact modules your business needs. Bundle 2 services for a flat <strong>15% discount</strong>, or 3+ services for a massive <strong>25% discount</strong>!
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono">
          <span className="text-slate-500">Selected:</span>
          <span className="font-bold text-slate-900 text-sm">{calculation.selectedCount} Services</span>
        </div>
      </div>

      {/* Main Grid: Options on Left, Live Quote on Right */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Module Selectors */}
        <div className="lg:col-span-7 space-y-6">
          {calculatorModules.map((module) => {
            const currentSelection = selections[module.id] || "none";

            return (
              <div
                key={module.id}
                className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {module.title}
                  </h4>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 font-semibold">
                    {module.category}
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                  {module.options.map((opt) => {
                    const isSelected = currentSelection === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(module.id, opt.id)}
                        className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "bg-emerald-50/80 border-emerald-500 shadow-xs ring-2 ring-emerald-500/20"
                            : "bg-white border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-slate-900 leading-tight">
                              {opt.label}
                            </span>
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                            {opt.description}
                          </p>
                        </div>

                        <div className="pt-2 mt-2 border-t border-slate-100 text-[11px] font-mono">
                          {opt.setupPrice === 0 ? (
                            <span className="text-slate-400 font-medium">—</span>
                          ) : (
                            <div className="text-slate-900">
                              <span className="font-bold">₹{opt.monthlyPrice.toLocaleString()}/mo</span>
                              <span className="text-slate-500 text-[10px] block">
                                Setup: ₹{opt.setupPrice.toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Dynamic Price Summary Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white shadow-2xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                  Live Custom Quote
                </span>
                <h4 className="text-xl font-bold tracking-tight text-white mt-0.5">
                  Investment Summary
                </h4>
              </div>
              {calculation.discountPercent > 0 && (
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                  {calculation.discountPercent}% OFF APPLIED
                </div>
              )}
            </div>

            {/* Selected Breakdown List */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 text-xs text-slate-300">
              {calculation.selectedItemsSummary.length === 0 ? (
                <p className="text-slate-500 italic">No services selected yet. Pick modules on the left.</p>
              ) : (
                calculation.selectedItemsSummary.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))
              )}
            </div>

            {/* Pricing Math */}
            <div className="space-y-3 pt-4 border-t border-slate-800 text-sm">
              <div className="flex items-center justify-between text-slate-400">
                <span>Total One-Time Setup:</span>
                <div className="text-right">
                  {calculation.discountPercent > 0 && (
                    <span className="line-through text-slate-600 text-xs mr-2">
                      ₹{calculation.rawSetup.toLocaleString()}
                    </span>
                  )}
                  <span className="text-white font-bold font-mono">
                    ₹{calculation.finalSetup.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-slate-400">
                <span>Monthly Platform Maintenance:</span>
                <div className="text-right">
                  {calculation.discountPercent > 0 && (
                    <span className="line-through text-slate-600 text-xs mr-2">
                      ₹{calculation.rawMonthly.toLocaleString()}
                    </span>
                  )}
                  <span className="text-emerald-400 font-bold font-mono text-base">
                    ₹{calculation.finalMonthly.toLocaleString()} / mo
                  </span>
                </div>
              </div>

              {calculation.discountPercent > 0 && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-xs text-emerald-300 flex items-center justify-between">
                  <span>Bundle Savings:</span>
                  <span className="font-mono font-bold">
                    Saved ₹{(calculation.setupDiscount + calculation.monthlyDiscount).toLocaleString()}!
                  </span>
                </div>
              )}
            </div>

            {/* Annual Deal Callout */}
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-200">
                <span>Annual Payment Plan:</span>
                <span className="text-emerald-400 font-mono">2 Months Free</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Pay ₹{calculation.annualLumpSum.toLocaleString()} annually (Save ₹{calculation.annualSavings.toLocaleString()} on monthly fees).
              </p>
            </div>

            {/* Direct CTA */}
            <div className="space-y-2 pt-2">
              <a
                href={whatsappQuoteUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm tracking-wider uppercase text-center flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Quote on WhatsApp</span>
              </a>
              <p className="text-[10px] text-center text-slate-500">
                Instant reply from senior software engineer · Same-day deployment available
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
