import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Copy, ExternalLink, QrCode } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { toolsFaqs } from "@/data/compareData";

export const ToolsPage: React.FC = () => {
  const [countryCode, setCountryCode] = useState("91");
  const [phone, setPhone] = useState("7417484184");
  const [message, setMessage] = useState("Hi! I found your business on Google and want to know more.");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWidget, setCopiedWidget] = useState(false);

  const cleanPhone = `${countryCode.replace(/\D/g, "")}${phone.replace(/\D/g, "")}`;
  const generatedLink = `https://wa.me/${cleanPhone}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ""}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(generatedLink)}`;

  const widgetSnippet = `<a href="${generatedLink}" target="_blank" rel="noopener noreferrer" style="position:fixed;bottom:20px;right:20px;background:#0b6e4f;color:#fff;padding:12px 18px;border-radius:999px;font-family:sans-serif;font-weight:600;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,0.18);z-index:9999;">Chat on WhatsApp</a>`;

  const copyText = (text: string, which: "link" | "widget") => {
    navigator.clipboard?.writeText(text);
    if (which === "link") {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedWidget(true);
      setTimeout(() => setCopiedWidget(false), 2000);
    }
  };

  return (
    <div className="w-full bg-paper text-ink">
      <PageHero
        title="Free WhatsApp Link & QR Code Generator."
        accent="Zero sign-up"
        sub="Create custom wa.me click-to-chat links, scannable WhatsApp QR codes, and floating website chat buttons in seconds."
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#link-generator"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
          >
            Create WhatsApp link <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf"
          >
            Compare WaveConnect vs Wati & Gallabox <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      {/* ═══════ INTERACTIVE GENERATOR ═══════ */}
      <section id="link-generator" className="bg-paper-2 px-4 sm:px-8 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 ring-1 ring-black/5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">1. Enter your WhatsApp number</h2>
            <p className="mt-2 text-slate-600 text-sm">
              Works for personal WhatsApp and WhatsApp Business numbers worldwide.
            </p>

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="wa-cc" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Country Code
                  </label>
                  <input
                    id="wa-cc"
                    type="text"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    placeholder="91"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor="wa-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    WhatsApp Phone Number
                  </label>
                  <input
                    id="wa-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="wa-msg" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Pre-filled Welcome Message (Optional)
                </label>
                <textarea
                  id="wa-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi! I would like to know your pricing..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
                />
              </div>

              <div className="pt-2">
                <p className="text-sm font-semibold text-slate-700 mb-2">Your wa.me Click-to-Chat Link</p>
                <div className="flex items-center gap-2 bg-paper p-3 rounded-xl border border-black/10">
                  <code className="text-xs sm:text-sm font-mono text-slate-800 break-all flex-1">{generatedLink}</code>
                  <button
                    type="button"
                    onClick={() => copyText(generatedLink, "link")}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ink text-white text-xs font-semibold hover:bg-leaf transition-colors cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLink ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700 mb-2">Website Floating WhatsApp Button HTML</p>
                <div className="flex items-start gap-2 bg-paper p-3 rounded-xl border border-black/10">
                  <code className="text-xs font-mono text-slate-700 break-all flex-1">{widgetSnippet}</code>
                  <button
                    type="button"
                    onClick={() => copyText(widgetSnippet, "widget")}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ink text-white text-xs font-semibold hover:bg-leaf transition-colors cursor-pointer"
                  >
                    {copiedWidget ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedWidget ? "Copied" : "Copy HTML"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 ring-1 ring-black/5 text-center">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-leaf mb-4">
                <QrCode className="w-4 h-4" /> Instant WhatsApp QR Code
              </div>
              <div className="mx-auto w-48 h-48 bg-paper rounded-xl p-3 flex items-center justify-center border border-black/5">
                <img
                  src={qrUrl}
                  alt={`WhatsApp QR code for +${cleanPhone}`}
                  width={180}
                  height={180}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Print on product packaging, store counters, invoices, and brochures.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={generatedLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-leaf text-white text-sm font-semibold hover:bg-[#095c42]"
                >
                  Test Link <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-haldi rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold">Getting too many leads on one phone?</h3>
              <p className="mt-2 text-sm text-ink/80 leading-relaxed">
                Connect your official WhatsApp number to TechWale WaveConnect so your whole sales team can reply from
                their own laptops — flat ₹699/month, zero per-user fees.
              </p>
              <a
                href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                  "Hi TechWale! I used your WhatsApp link tool and want a demo of WaveConnect."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink text-white text-sm font-semibold hover:bg-leaf transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" /> Try WaveConnect Free
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ EDUCATIONAL SEO CONTENT & FAQ ═══════ */}
      <section className="px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-[900px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl mb-4">Why use click-to-chat WhatsApp links?</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-12">
            Indian buyers prefer messaging over filling out long contact forms. Adding a pre-filled{" "}
            <code className="font-mono text-sm bg-paper-2 px-1.5 py-0.5 rounded">wa.me</code> link on Instagram bios,
            Google Business Profiles, Click-to-WhatsApp ads, and landing pages increases lead conversion rates and lets
            your team see exactly which campaign each customer came from.
          </p>
          <h3 className="display text-2xl sm:text-3xl mb-8">Frequently asked questions</h3>
          <FAQAccordion items={toolsFaqs} />
        </div>
      </section>
    </div>
  );
};
