import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FAQAccordion } from "@/components/FAQAccordion";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { compareFaqs, competitorComparisonRows } from "@/data/compareData";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const vsCards = [
  {
    competitor: "TechWale vs Wati",
    badge: "Wati Alternative India",
    summary:
      "Wati charges higher monthly tiers with per-seat upgrades and conversation markups. TechWale WaveConnect gives your entire team one shared official WhatsApp inbox from ₹699/mo flat with 0% Meta API markup.",
    points: [
      "Flat monthly price — add agents without per-user license penalties",
      "0% markup on Meta WhatsApp Business API conversation charges",
      "Built-in GST CRM, employee phone monitoring (TeamWA) and vendor bots",
    ],
  },
  {
    competitor: "TechWale vs Gallabox",
    badge: "Gallabox Alternative",
    summary:
      "Gallabox focuses on quarterly or annual billing with user caps on starter tiers. TechWale offers flexible monthly plans, your own private PostgreSQL database, and direct Mumbai engineering support.",
    points: [
      "No forced quarterly lock-in; start monthly or save 2 months annually",
      "Private database ownership — your leads and chats stay yours",
      "Includes QR-based sales phone oversight (TeamWA) and GST/TDS ERP",
    ],
  },
  {
    competitor: "TechWale vs Zoho & HubSpot CRM",
    badge: "WhatsApp-First CRM",
    summary:
      "Traditional CRMs charge ₹1,000–₹3,000+ per user every month and need third-party WhatsApp connectors. TechWale ships WhatsApp, lead pipelines, and GST invoicing in one unified dashboard.",
    points: [
      "Native WhatsApp inbox + lead tracking without extra BSP plugins",
      "GST-compliant invoicing, TDS calculations, and vendor ledgers built in",
      "Live in 24–48 hours with zero consulting retainers",
    ],
  },
  {
    competitor: "TechWale vs Software Agencies",
    badge: "Turnkey + Custom",
    summary:
      "Custom software agencies in India take 3–6 months and lakhs in upfront fees. TechWale deploys 7 battle-tested platforms in 48 hours and customizes modules to your exact workflow.",
    points: [
      "Proven production code already running at scale in Indian businesses",
      "Custom ERP, inventory bots, storefronts, and Chrome extensions",
      "Direct access to senior Mumbai engineers on WhatsApp",
    ],
  },
];

export const ComparePage: React.FC = () => {
  const [agents, setAgents] = useState(10);
  const [monthlyConvos, setMonthlyConvos] = useState(5000);

  // Typical per-seat BSP estimate (e.g. ₹2,499 base for 5 seats + ₹1,200 per extra seat + ~₹0.25 markup/convo)
  const typicalPlatformAnnual = (agents <= 5 ? 2499 : 2499 + (agents - 5) * 1200) * 12;
  const typicalMarkupAnnual = monthlyConvos * 0.25 * 12;
  const typicalTotal = Math.round(typicalPlatformAnnual + typicalMarkupAnnual);

  // TechWale WaveConnect Pro flat ₹2,199/mo + ₹0 per-seat + ₹0 Meta markup
  const techwaleTotal = 2199 * 12;
  const estimatedAnnualSavings = Math.max(0, typicalTotal - techwaleTotal);

  return (
    <div className="w-full bg-paper text-ink">
      <PageHero
        title="Compare TechWale vs Wati, Gallabox & CRMs."
        accent="Zero per-user fees"
        sub="See how TechWale WaveConnect and TechWale CRM stack up against Wati, Gallabox, AiSensy, Interakt, Zoho CRM, and custom software agencies in India."
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={waLink("Hi TechWale! I want to compare WaveConnect / CRM for my team and book a demo.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Book a migration demo
          </a>
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf"
          >
            See flat monthly pricing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      {/* ═══════ SAVINGS CALCULATOR ═══════ */}
      <section className="bg-paper-2 px-4 sm:px-8 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="display text-3xl sm:text-4xl">Calculate what per-seat pricing costs you</h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              Per-user fees and conversation markups quietly multiply as your sales and support teams grow. Slide your
              team size to see the annual difference with TechWale’s flat pricing.
            </p>

            <div className="mt-8 space-y-6 bg-white p-6 rounded-2xl ring-1 ring-black/5">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <label htmlFor="compare-agents">Team members / agents</label>
                  <span className="font-mono text-leaf">{agents} agents</span>
                </div>
                <input
                  id="compare-agents"
                  type="range"
                  min={2}
                  max={50}
                  value={agents}
                  onChange={(e) => setAgents(Number(e.target.value))}
                  className="w-full accent-[#0b6e4f]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <label htmlFor="compare-convos">Monthly WhatsApp conversations</label>
                  <span className="font-mono text-leaf">{monthlyConvos.toLocaleString("en-IN")} / mo</span>
                </div>
                <input
                  id="compare-convos"
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={monthlyConvos}
                  onChange={(e) => setMonthlyConvos(Number(e.target.value))}
                  className="w-full accent-[#0b6e4f]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-leaf text-white rounded-2xl p-8 sm:p-10 shadow-xl">
            <p className="text-sm uppercase tracking-wider text-white/75 font-semibold">Estimated annual savings</p>
            <div className="mt-2 font-display text-5xl sm:text-6xl font-bold">
              ₹{estimatedAnnualSavings.toLocaleString("en-IN")}
              <span className="text-xl font-normal text-white/80"> / year</span>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/15 text-sm">
              <div>
                <p className="text-white/70">Typical per-seat BSP + markup</p>
                <p className="mt-1 text-xl font-bold font-mono">₹{typicalTotal.toLocaleString("en-IN")}/yr</p>
              </div>
              <div>
                <p className="text-white/70">TechWale WaveConnect Pro (flat)</p>
                <p className="mt-1 text-xl font-bold font-mono text-haldi">₹{techwaleTotal.toLocaleString("en-IN")}/yr</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-white/70">
              Note: Official Meta WhatsApp conversation fees are billed directly by Meta at 0% TechWale markup.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ COMPARISON MATRIX ═══════ */}
      <section className="px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="display text-3xl sm:text-4xl">Side-by-side feature & pricing comparison</h2>
            <p className="mt-3 text-slate-600 text-lg">
              Comparing TechWale against leading WhatsApp Business API providers, CRMs, and software vendors in India.
            </p>
          </Reveal>

          <div className="mt-10 overflow-x-auto rounded-2xl ring-1 ring-black/10 bg-white">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="bg-paper-2 text-slate-700 border-b border-black/10">
                  <th className="py-4 px-5 font-semibold">Capability</th>
                  <th className="py-4 px-5 font-bold text-leaf bg-emerald-50/70">TechWale</th>
                  <th className="py-4 px-5 font-semibold">Wati</th>
                  <th className="py-4 px-5 font-semibold">Gallabox</th>
                  <th className="py-4 px-5 font-semibold">AiSensy / Interakt</th>
                  <th className="py-4 px-5 font-semibold">Zoho / HubSpot CRM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {competitorComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-paper/60 transition-colors">
                    <td className="py-4 px-5 font-semibold text-slate-900">{row.feature}</td>
                    <td className="py-4 px-5 font-medium text-slate-900 bg-emerald-50/40">{row.techwale}</td>
                    <td className="py-4 px-5 text-slate-600">{row.wati}</td>
                    <td className="py-4 px-5 text-slate-600">{row.gallabox}</td>
                    <td className="py-4 px-5 text-slate-600">{row.aisensyInterakt}</td>
                    <td className="py-4 px-5 text-slate-600">{row.traditionalCrm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════ DETAILED VS CARDS ═══════ */}
      <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl">Detailed competitor breakdown</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {vsCards.map((card) => (
              <div key={card.competitor} className="bg-white rounded-2xl p-7 ring-1 ring-black/5 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-haldi text-ink">
                    {card.badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold">{card.competitor}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{card.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCheck className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-black/5">
                  <Link
                    to="/services/waveconnect"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf hover:underline"
                  >
                    Explore WaveConnect Inbox <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FAQ ═══════ */}
      <section className="px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-[900px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl mb-10">Switching & comparison FAQs</h2>
          <FAQAccordion items={compareFaqs} />
        </div>
      </section>
    </div>
  );
};
