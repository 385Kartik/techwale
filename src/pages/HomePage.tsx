import React from "react";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import { plainCopy, plainFeatures, getStartedSteps, defaultCopy } from "@/data/plainCopy";
import { companyContact, companyMetrics } from "@/data/company";
import { homeFaqs } from "@/data/faqs";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ChatFinder } from "@/components/ChatFinder";
import { planPrice } from "@/components/PlanPricing";
import { ProductIcon } from "@/components/ProductIcon";
import { WhatsAppIcon } from "@/components/Icons";
import { ArrowRight, ArrowUpRight, Check, CheckCheck } from "lucide-react";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const featured = ["chatbox", "chatsy", "vendorflow", "crm-erp"];

/* each stacked card gets its own solid colour; ink text unless the surface is dark */
const cardTheme = [
  { bg: "bg-leaf", text: "text-white", sub: "text-white/80", tick: "text-leaf-bright", btn: "bg-white text-leaf hover:bg-haldi hover:text-ink", dark: true },
  { bg: "bg-haldi", text: "text-ink", sub: "text-ink/75", tick: "text-ink", btn: "bg-ink text-white hover:bg-leaf", dark: false },
  { bg: "bg-chili", text: "text-ink", sub: "text-ink/80", tick: "text-ink", btn: "bg-ink text-white hover:bg-leaf", dark: false },
  { bg: "bg-paper-2", text: "text-ink", sub: "text-slate-600", tick: "text-leaf", btn: "bg-ink text-white hover:bg-leaf", dark: false },
];

/** Who it is for, from the platforms' own target audience lines. */
const businesses = [
  "Retail stores",
  "Wholesalers",
  "Distributors",
  "Mobile number dealers",
  "Real estate agencies",
  "Trading desks",
  "Hardware suppliers",
  "D2C brands",
  "Service companies",
  "Support teams",
];

const shell = "max-w-[1240px] mx-auto px-4 sm:px-8";
const h2 = "display text-[clamp(2.4rem,5.4vw,4.6rem)]";

export const HomePage: React.FC = () => {
  const rest = servicesData.filter((s) => !featured.includes(s.id));

  return (
    <div className="w-full bg-paper text-ink">
      {/* ═══════ HERO ═══════ */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className={`${shell} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
          <div className="min-w-0 lg:col-span-7">
            <h1 className="display text-[clamp(2.7rem,5.4vw,5rem)]">
              Your business already runs on <span className="text-leaf">WhatsApp</span>. Now run it <span className="mark">properly</span>
            </h1>
            <p className="mt-7 text-lg sm:text-xl text-slate-700 max-w-xl leading-relaxed">
              One number for your whole team, every sales chat on one screen, vendor stock and GST bills handled.
              Clear monthly plans, no hidden charges.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={waLink("Hi TechWale! I want a free demo for my business.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" /> Get a free demo
              </a>
              <Link to="/pricing" className="btn-arrow inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
                See prices <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-slate-700">
              {["No setup fee on most plans", "Live in 24–48 hours", "Your data stays yours"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CheckCheck className="w-4 h-4 text-sky-600" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="lg:hidden mt-10 font-display text-xl font-bold">
              Not sure what you need? <span className="mark">Try the chat</span> below
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            {/* hand-written style prompt pointing down at the chat */}
            <div className="hidden lg:flex items-end justify-center gap-1 mb-2" aria-hidden="true">
              <span className="font-display text-[26px] font-bold leading-none -rotate-2">
                Not sure what you need? <span className="mark">Try it</span>
              </span>
              <svg width="54" height="48" viewBox="0 0 54 48" fill="none" className="shrink-0 translate-y-4 text-ink">
                <path d="M4 5c20-2 36 8 40 32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M35 32l9 9 5-12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <ChatFinder />
          </div>
        </div>
      </section>

      {/* ═══════ TICKER ═══════ */}
      <section className="bg-haldi py-5 overflow-hidden" aria-label="Who uses TechWale">
        <div className="marquee-track">
          {[...businesses, ...businesses].map((b, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 font-display text-2xl sm:text-3xl font-bold tracking-tight whitespace-nowrap">
              {b}
              <CheckCheck className="w-6 h-6 text-leaf" aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      {/* ═══════ STACKED PRODUCTS ═══════ */}
      <section className="py-24 sm:py-32">
        <div className={shell}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h2 className={`${h2} lg:col-span-8`}>
              Four tools. <span className="mark">One</span> WhatsApp.
            </h2>
            <p className="lg:col-span-4 text-lg text-slate-600 leading-relaxed">
              Start with the one that hurts most today. Add the others later, they already talk to each other.
            </p>
          </div>

        </div>

        <div className="mt-14 sm:mt-20 max-w-[1720px] mx-auto px-3 sm:px-5">
            {featured.map((id, i) => {
              const s = servicesData.find((x) => x.id === id)!;
              const copy = plainCopy[id] ?? defaultCopy;
              const t = cardTheme[i];
              return (
                <article
                  key={id}
                  className={`lg:sticky ${t.bg} ${t.text} ${t.dark ? "on-color" : ""} rounded-[20px] p-6 sm:p-10 lg:px-16 lg:py-14 mb-6 lg:mb-10 lg:min-h-[calc(100vh-128px)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center shadow-[0_-12px_40px_-24px_rgba(80,52,14,0.35)]`}
                  style={{ top: `${84 + i * 20}px` }}
                >
                  <div className="min-w-0 lg:col-span-4">
                    <div className="flex items-center gap-4">
                      <span className="num-outline font-display text-6xl sm:text-7xl font-bold leading-none">0{i + 1}</span>
                      <span className="font-display text-2xl font-bold">{s.shortName}</span>
                    </div>
                    <h3 className="mt-6 font-display text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.02] tracking-[-0.035em]">{copy.headline}</h3>
                    <ul className="mt-6 space-y-2.5">
                      {plainFeatures[id]?.slice(0, 3).map((f) => (
                        <li key={f.title} className={`flex gap-2.5 ${t.sub}`}>
                          <Check className={`mt-0.5 w-5 h-5 shrink-0 ${t.tick}`} strokeWidth={3} />
                          {f.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link to={`/services/${id}`} className={`btn-arrow inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors ${t.btn}`}>
                        How it works <ArrowRight className="w-4 h-4" />
                      </Link>
                      <span className={`text-sm ${t.sub}`}>
                        from <strong className={t.text}>{s.plans[0]?.monthlyFee}</strong>
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 lg:col-span-8">
                    <BrowserFrame src={s.image} alt={`${s.title} dashboard screenshot`} url={s.previewSubtitle} />
                  </div>
                </article>
              );
            })}
        </div>

        <div className={shell}>
          {/* index of the rest */}
          <div className="mt-20">
            <h3 className="font-display text-2xl font-bold">And three more when you grow</h3>
            <ul className="mt-6 border-t-2 border-ink">
              {rest.map((s, i) => (
                <li key={s.id} className="border-b border-ink/15">
                  <Link to={`/services/${s.id}`} className="group grid grid-cols-12 items-center gap-4 py-6 sm:py-8 hover:bg-haldi/40 transition-colors px-2 -mx-2 rounded-lg">
                    <span className="col-span-2 sm:col-span-1 font-mono text-sm text-slate-500">0{featured.length + i + 1}</span>
                    <span className="col-span-10 sm:col-span-4 flex items-center gap-3">
                      <ProductIcon id={s.id} />
                      <span className="font-display text-2xl sm:text-4xl font-bold tracking-tight">{s.shortName}</span>
                    </span>
                    <span className="hidden sm:block sm:col-span-4 text-slate-600">{(plainCopy[s.id] ?? defaultCopy).short}</span>
                    <span className="col-span-10 col-start-3 sm:col-start-auto sm:col-span-2 text-sm text-slate-600">from {s.plans[0]?.monthlyFee}</span>
                    <ArrowUpRight className="col-span-2 sm:col-span-1 justify-self-end w-7 h-7 transition-transform group-hover:rotate-45" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════ BIG NUMBERS ═══════ */}
      <section className="bg-paper-2 py-20 sm:py-28">
        <div className={shell}>
          <h2 className={h2}>
            Why businesses pick <span className="mark">TechWale</span>
          </h2>
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-t-2 border-ink">
            {companyMetrics.map((m, i) => (
              <div key={m.label} className={`pt-6 pb-2 pr-6 ${i % 2 === 1 ? "pl-6 border-l border-ink/15" : ""} ${i === 2 ? "lg:pl-6 lg:border-l" : ""}`}>
                <div className="display text-[clamp(3.6rem,8vw,7rem)] text-chili-ink">{m.value}</div>
                <div className="mt-3 font-semibold text-lg">{m.label}</div>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ STEPS AS A CHAT ═══════ */}
      <section className="py-24 sm:py-32">
        <div className={`${shell} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-5">
            <h2 className={h2}>
              From <span className="mark">“Hi”</span> to live
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">No forms, no sales calls you did not ask for. It starts with one WhatsApp message.</p>
          </div>
          <div className="lg:col-span-7 wa-wall rounded-2xl p-5 sm:p-8 flex flex-col gap-4">
            {getStartedSteps.map((s, i) => {
              const mine = i === 0;
              return (
                <div key={s.title} className={`max-w-[88%] rounded-xl px-5 py-4 shadow-sm ${mine ? "self-end bg-bubble rounded-tr-sm" : "self-start bg-white rounded-tl-sm"}`}>
                  <div className="text-[12px] font-semibold text-leaf">{mine ? "You" : "TechWale"} · Step {i + 1}</div>
                  <div className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight">{s.title}</div>
                  <p className="mt-1 text-slate-600">{s.body}</p>
                  <div className="mt-1 text-right text-[11px] text-slate-400">
                    ✓✓
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ PRICE LIST ═══════ */}
      <section id="packages" className="bg-paper-2 py-24 sm:py-32">
        <div className={shell}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h2 className={`${h2} lg:col-span-8`}>
              Clear prices. <span className="mark">No surprises</span>
            </h2>
            <p className="lg:col-span-4 text-lg text-slate-600">Starting price of every platform. Pay yearly for the lowest price.</p>
          </div>
          <ul className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesData.map((s) => {
              const p = s.plans[0];
              if (!p) return null;
              const price = p.billing ? `${planPrice(p, "yearly").price} / mo` : p.monthlyFee;
              return (
                <li key={s.id}>
                  <Link to={`/services/${s.id}#pricing`} className="group flex h-full items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-black/5 hover:ring-leaf/40 transition-shadow">
                    <ProductIcon id={s.id} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-slate-900">{s.shortName}</span>
                      <span className="block text-sm text-slate-500">
                        from <span className="font-semibold text-slate-900">{price}</span>
                        {p.billing ? " yearly" : ""}{p.setupFee === "Free" ? ", no setup fee" : ""}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-leaf shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            <Link to="/pricing" className="btn-arrow inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              See every plan and feature <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/tools" className="btn-arrow inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              Free WhatsApp Link & QR Tool <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/custom-software" className="btn-arrow inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              Custom Software & ERP Mumbai <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ FAQ AS A CHAT ═══════ */}
      <section className="py-24 sm:py-32">
        <div className={`${shell} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <h2 className={`${h2} lg:col-span-4`}>
            You <span className="mark">asked</span>
          </h2>
          <div className="lg:col-span-8 flex flex-col gap-3">
            {homeFaqs.map((f, i) => (
              <details key={f.question} className="group flex flex-col" open={i === 0}>
                <summary className="list-none cursor-pointer self-end max-w-[88%] ml-auto rounded-xl rounded-tr-sm bg-bubble px-5 py-3.5 font-semibold shadow-sm hover:bg-[#c9f5c1] transition-colors">
                  {f.question}
                </summary>
                <p className="mt-2 max-w-[88%] rounded-xl rounded-tl-sm bg-white px-5 py-3.5 text-slate-700 leading-relaxed shadow-sm chat-pop">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="pb-24 sm:pb-32">
        <div className={shell}>
          <div className="rounded-2xl bg-haldi px-6 sm:px-14 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h2 className="display text-[clamp(3.4rem,10vw,9rem)]">Just say “Hi”</h2>
              <p className="mt-6 text-lg sm:text-xl text-ink/80 max-w-xl">
                Talk to the people who will set it up. Free demo, no commitment.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={waLink("Hi TechWale!")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" /> Chat on WhatsApp
              </a>
              <a href={`tel:${companyContact.phonePrimary.replace(/\s+/g, "")}`} className="mt-4 block font-mono text-lg font-semibold hover:text-leaf">
                {companyContact.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
