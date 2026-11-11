import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import {
  companyContact,
} from "@/data/company";
import {
  FluidGradientBackground,
} from "@/components/FluidGradientBackground";
import {
  } from "lucide-react";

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
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-8 text-center w-full overflow-hidden bg-[#fff6ea]">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-[-0.03em] leading-[1.08]">
            Let's talk about{" "}
            <span className="font-display-serif text-[1.1em] text-orange-600">
              your business
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto">
            Tell us what you want to fix or build. We reply within one business day with a clear plan and price.
          </p>
        </div>

      </section>

      {/* ─── 2. CONTACT PAGE BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-16 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white ring-1 ring-black/5 p-6 sm:p-8 rounded-xl space-y-6">
              <h2 className="text-base font-bold text-slate-900 tracking-wide">
                Reach us directly
              </h2>

              <div className="space-y-3.5 text-xs">
                {/* WhatsApp */}
                <a
                  href={companyContact.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all group "
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <WhatsAppIcon className="w-4 h-4" />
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
                  <div className="text-xs text-slate-500">
                    Phone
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
                  <div className="text-xs text-slate-500">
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
                  <div className="text-xs text-slate-500">
                    Office & hours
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
            <div className="bg-white ring-1 ring-black/5 p-8 sm:p-10 rounded-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Tell us what you need</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in a few details and we will get back to you with a proposal.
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Your name *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Radhe / Kartik"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Business Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="contact@company.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Phone / WhatsApp</label>
                      <input
                        type="text"
                        placeholder="+91 96194..."
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-900 mb-1">Company</label>
                      <input
                        type="text"
                        placeholder="Company Name"
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-900 mb-1">Project Category *</label>
                    <select
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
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
                    <label className="block text-xs font-medium text-slate-900 mb-1">What do you need? *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="For example: 5 people reply to customers on one WhatsApp number..."
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-lg text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 transition-all disabled:opacity-50 shadow-md shadow-orange-500/25 cursor-pointer"
                  >
                    {loading ? "Sending..." : "Send my request"}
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
