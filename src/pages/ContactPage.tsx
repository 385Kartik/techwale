import React, { useState } from "react";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react";

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Direct Channels & Architectural Proposals</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Commission Your{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Architecture
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Tell us about your upcoming platform or operational bottleneck. Our technical leadership responds within one business day with a concrete specification.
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

      {/* ─── 2. CONTACT PAGE BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-16 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}
        <div className="absolute top-1/4 -right-32 w-[650px] h-[650px] bg-gradient-to-bl from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -left-32 w-[650px] h-[650px] bg-gradient-to-tr from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

        <div className="grid lg:grid-cols-12 gap-10 items-start relative z-10">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 shadow-xs p-6 sm:p-8 rounded-xl space-y-6">
              <h2 className="text-base font-bold text-slate-900 tracking-wide">
                Direct Contact Channels
              </h2>

              <div className="space-y-3.5 text-xs">
                {/* WhatsApp */}
                <a
                  href={companyContact.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all group shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <MessageSquare className="w-4 h-4 fill-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      WhatsApp Direct Line
                    </div>
                    <div className="text-slate-500 mt-0.5">
                      Fastest response directly with our leadership team
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Telephone Line
                  </div>
                  <div>
                    <a
                      href={`tel:${companyContact.phonePrimary.replace(/\s+/g, '')}`}
                      className="block font-semibold text-slate-900 hover:text-orange-600 text-sm transition-colors"
                    >
                      {companyContact.phonePrimary} (Direct Desk)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${companyContact.email}`}
                    className="block font-semibold text-slate-900 hover:text-orange-600 text-sm transition-colors"
                  >
                    {companyContact.email}
                  </a>
                </div>

                {/* Location */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Base & Working Hours
                  </div>
                  <div className="text-slate-900 font-medium">
                    {companyContact.location}
                  </div>
                  <div className="text-slate-500 text-[11px] pt-1">
                    {companyContact.hours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Workspace */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 shadow-xs p-8 sm:p-10 rounded-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Submit Specifications</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Provide brief context below to receive a formal architectural proposal.
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-12 space-y-3 bg-emerald-50 p-8 rounded-xl border border-emerald-200">
                  <div className="text-slate-900 font-bold text-lg">Inquiry Received</div>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    Thank you. Our leadership team will review your submission and contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Point of Contact *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Radhe / Kartik"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Business Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="contact@company.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Phone / WhatsApp</label>
                      <input
                        type="text"
                        placeholder="+91 96194..."
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Organization</label>
                      <input
                        type="text"
                        placeholder="Company Name"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-900 mb-1">Project Category *</label>
                    <select
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                    >
                      <option>1. WaveConnect WhatsApp Team Inbox</option>
                      <option>2. TeamWA Employee WhatsApp & Call Monitor</option>
                      <option>3. VendorFlow WhatsApp Stock Bot</option>
                      <option>4. Numberwale ERP & Business CRM</option>
                      <option>5. Custom E-Commerce & Storefront</option>
                      <option>6. Autonomous 24/7 Customer AI Bot</option>
                      <option>7. Multi-Store Chrome Scraper Extension</option>
                      <option>Other Custom Technology Project</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-900 mb-1">Requirements & Objectives *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Outline your requirements, existing workflows, or objectives..."
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50 shadow-md shadow-orange-500/25 cursor-pointer"
                  >
                    {loading ? "Transmitting..." : "Send Technical Proposal Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
