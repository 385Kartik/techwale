import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { Link } from "react-router-dom";
import { servicesData, type ServiceItem } from "@/data/services";
import { bundledPackages } from "@/data/pricing";
import { companyContact, companyMetrics, clientLogos, testimonials } from "@/data/company";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { ChatDemo } from "@/components/ChatDemo";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Server,
  IndianRupee,
  Quote,
  Rocket,
  Users,
} from "lucide-react";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const homeFaqs: FAQItem[] = [
  {
    question: "Do you charge per user or per agent?",
    answer: "No. Every plan is a flat monthly price. You can add more team members without paying per-seat licences.",
  },
  {
    question: "How fast can we go live?",
    answer: "Turnkey packs are deployed in 24–48 hours with a dedicated onboarding engineer guiding you through setup.",
  },
  {
    question: "Who owns our customer data?",
    answer: "You do. Conversations, leads and financials live in your own private database, not in a shared third-party cloud.",
  },
  {
    question: "Do you use the official WhatsApp API?",
    answer: "WaveConnect connects through the official Meta WhatsApp Cloud API. Other tools, like TeamWA, link your team's office phones using a quick QR scan.",
  },
  {
    question: "Can I start small and add more later?",
    answer: "Yes. Start with a single platform or a starter pack and add engines as you grow. Annual billing also gives you two months free.",
  },
];

/** Cursor-follow glow: write pointer position into CSS vars used by .spot::before */
const trackSpot = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/* ─── Light browser window used for product screenshots ─── */
const BrowserFrame: React.FC<{ src: string; alt: string; url: string }> = ({ src, alt, url }) => (
  <div className="rounded-xl overflow-hidden bg-white shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35),0_8px_24px_-8px_rgba(15,23,42,0.12)]">
    <div className="flex items-center gap-3 px-4 py-2.5 bg-stone-50">
      <div className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
      </div>
      <div className="mx-auto max-w-[60%] truncate px-4 py-0.5 rounded text-[11px] text-stone-500 bg-white">
        {url}
      </div>
      <div className="w-10" />
    </div>
    <img src={src} alt={alt} loading="lazy" className="w-full h-auto block" />
  </div>
);

const splitFeature = (f: string) => {
  const i = f.indexOf(":");
  return i > 0 ? { title: f.slice(0, i), desc: f.slice(i + 1).trim() } : { title: f, desc: "" };
};

const firstPrice = (s: ServiceItem) => s.plans[0]?.monthlyFee ?? "";

/* pastel panel theme per flagship engine */
const panelTheme: Record<string, { bg: string; chip: string; tick: string; btn: string; num: string }> = {
  waveconnect: { bg: "bg-emerald-50", chip: "bg-emerald-100 text-emerald-800", tick: "text-emerald-600", btn: "bg-emerald-600 hover:bg-emerald-700", num: "text-emerald-200/70" },
  teamwa: { bg: "bg-orange-50", chip: "bg-orange-100 text-orange-800", tick: "text-orange-600", btn: "bg-orange-600 hover:bg-orange-700", num: "text-orange-200/70" },
  vendorflow: { bg: "bg-amber-50", chip: "bg-amber-100 text-amber-800", tick: "text-amber-600", btn: "bg-amber-600 hover:bg-amber-700", num: "text-amber-200/80" },
  "crm-erp": { bg: "bg-sky-50", chip: "bg-sky-100 text-sky-800", tick: "text-sky-600", btn: "bg-sky-600 hover:bg-sky-700", num: "text-sky-200/80" },
};

const steps = [
  { icon: WhatsAppIcon, title: "Tell us what you need", body: "Message us on WhatsApp or use the box above. Share your team size and what is breaking today.", bg: "bg-orange-100", ic: "bg-orange-500" },
  { icon: Rocket, title: "We deploy in 24–48 hours", body: "A dedicated onboarding engineer sets everything up on your private infrastructure.", bg: "bg-emerald-100", ic: "bg-emerald-500" },
  { icon: Users, title: "Your team goes live", body: "Everyone logs in and starts working. Flat monthly price, no matter how many people join.", bg: "bg-sky-100", ic: "bg-sky-500" },
];

const moreTheme: Record<string, string> = {
  storefront: "bg-violet-50",
  "ai-customer-bot": "bg-rose-50",
  "browser-extension": "bg-cyan-50",
};

const quoteBg = ["bg-emerald-50", "bg-orange-50", "bg-sky-50"];

export const HomePage: React.FC = () => {
  const [prompt, setPrompt] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      waLink(
        prompt.trim()
          ? `Hi Numberwale Tech team! I'm interested in: "${prompt.trim()}". Can you share architecture details and pricing?`
          : "Hi Numberwale Tech team! I want to deploy a sovereign WhatsApp shared inbox and employee sales monitoring hub for my business."
      ),
      "_blank"
    );
  };

  const flagship = servicesData.filter((s) =>
    ["waveconnect", "teamwa", "vendorflow", "crm-erp"].includes(s.id)
  );
  const more = servicesData.filter((s) =>
    ["storefront", "ai-customer-bot", "browser-extension"].includes(s.id)
  );

  return (
    <div className="w-full bg-white text-slate-900">
      {/* ═══════════ 1. HERO ═══════════ */}
      <section className="relative -mt-[68px] sm:-mt-[72px] bg-[#fff6ea] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="aurora-a absolute -top-40 -left-24 w-[560px] h-[560px] rounded-full bg-orange-200/60 blur-[110px]" />
          <div className="aurora-b absolute top-10 right-[-6%] w-[520px] h-[520px] rounded-full bg-emerald-200/60 blur-[110px]" />
          <div className="aurora-c absolute bottom-[-12%] left-[35%] w-[420px] h-[420px] rounded-full bg-amber-200/50 blur-[110px]" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 pt-32 sm:pt-40 pb-20 sm:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.2rem] font-semibold tracking-[-0.035em] leading-[1.03]">
                Scale your business on{" "}
                <span className="inline-block px-3 sm:px-4 rounded-xl bg-emerald-500 text-white font-display-serif text-[1.05em]">
                  WhatsApp
                </span>
                , without the chaos.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
                Shared team inboxes, live sales oversight and vendor stock gateways. Live in under 24 hours,
                one flat price, <span className="font-semibold text-slate-900">zero per-user licences.</span>
              </p>
            </Reveal>

            <Reveal delay={240}>
              <form onSubmit={submit} className="mt-9 max-w-xl">
                <div className="flex items-center gap-2 p-1.5 pl-5 rounded-xl bg-white shadow-[var(--shadow-lift)] ring-1 ring-black/5 focus-within:ring-emerald-400 transition-colors">
                  <input
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="What do you need? e.g. 5-agent shared inbox…"
                    className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-arrow shrink-0 inline-flex items-center gap-2 pl-5 pr-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">Chat on WhatsApp</span>
                    <span className="sm:hidden">Chat</span>
                    <ArrowUp className="w-4 h-4 rotate-45" />
                  </button>
                </div>
                <p className="mt-5 text-sm text-slate-500">No per-seat fees · Live in 24 hrs · Your data stays in your database</p>
              </form>
            </Reveal>
          </div>

          <Reveal delay={200} className="min-w-0 lg:col-span-5">
            <ChatDemo />
          </Reveal>
        </div>
      </section>

      {/* trust marquee */}
      <section className="border-b border-stone-200/80 py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Trusted in production by
        </p>
        <div className="marquee mt-5 overflow-hidden">
          <div className="marquee-track">
            {[...clientLogos, ...clientLogos].map((n, i) => (
              <span
                key={`${n}-${i}`}
                className="mx-6 sm:mx-9 whitespace-nowrap text-sm font-bold tracking-[0.14em] text-slate-300 hover:text-slate-700 transition-colors"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 2. HOW IT WORKS ═══════════ */}
      <section className="px-4 sm:px-8 py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                From “hi” to live in{" "}
                <span className="font-display-serif text-[1.08em] text-orange-600">two days</span>.
              </h2>
            </div>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((st, i) => (
              <Reveal key={st.title} delay={i * 90} className="min-w-0">
                <div className={`h-full rounded-2xl p-8 ${st.bg} transition-transform duration-300 hover:-translate-y-1`}>
                  <div className="flex items-center justify-between">
                    <span className={`w-12 h-12 rounded-xl ${st.ic} text-white flex items-center justify-center`}>
                      <st.icon className="w-6 h-6" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{st.title}</h3>
                  <p className="mt-2 text-slate-700/80 leading-relaxed">{st.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 3. FLAGSHIP ENGINES ═══════════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Four engines that run your sales, stock and{" "}
                <span className="font-display-serif text-[1.08em] text-orange-600">finances</span>.
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 space-y-8 sm:space-y-10">
            {flagship.map((s, i) => {
              const t = panelTheme[s.id];
              const feats = s.features.slice(0, 3).map(splitFeature);
              const flip = i % 2 === 1;
              return (
                <Reveal key={s.id}>
                  <div
                    id={`engine-${s.id}`}
                    className={`relative rounded-2xl ${t.bg} p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-28 overflow-hidden`}
                  >

                    <div className={`relative min-w-0 lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                      <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1]">{s.shortName}</h3>
                      <p className="mt-4 text-lg text-slate-700/80 leading-relaxed">{s.tagline}</p>
                      <ul className="mt-7 space-y-4">
                        {feats.map((f) => (
                          <li key={f.title} className="flex gap-3">
                            <Check className={`mt-1 w-5 h-5 shrink-0 ${t.tick}`} strokeWidth={2.5} />
                            <div>
                              <div className="text-[15px] font-semibold text-slate-900">{f.title}</div>
                              {f.desc && <div className="text-sm text-slate-600 leading-relaxed">{f.desc}</div>}
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <Link
                          to={`/services/${s.id}`}
                          className={`btn-arrow inline-flex items-center gap-2 px-5 py-3 rounded-lg text-white text-sm font-semibold transition-colors ${t.btn}`}
                        >
                          Explore {s.shortName} <ArrowRight className="w-4 h-4" />
                        </Link>
                        <span className="text-sm text-slate-600">
                          from <span className="font-semibold text-slate-900">{firstPrice(s)}</span>
                        </span>
                      </div>
                    </div>

                    <div className={`relative min-w-0 lg:col-span-7 ${flip ? "lg:order-1 lg:-ml-24" : "lg:-mr-24"}`}>
                      <div>
                        <BrowserFrame src={s.image} alt={`${s.shortName} dashboard`} url={s.previewSubtitle} />
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ 4. BOLD METRICS ═══════════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="relative max-w-[1200px] mx-auto rounded-2xl bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 text-white px-6 sm:px-14 py-14 sm:py-20 overflow-hidden">
            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
            <div className="absolute -left-16 -bottom-24 w-72 h-72 rounded-full bg-amber-300/30 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] max-w-2xl">
                Numbers that keep us{" "}
                <span className="font-display-serif text-[1.08em]">honest</span>.
              </h2>
              <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                {companyMetrics.slice(0, 4).map((m) => (
                  <div key={m.label}>
                    <div className="text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums">
                      <CountUp value={m.value} />
                    </div>
                    <div className="mt-2 font-semibold">{m.label}</div>
                    <p className="mt-1 text-sm text-white/80 leading-relaxed">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═══════════ 5. MORE PLATFORMS ═══════════ */}
      <section className="bg-[#fff6ea] px-4 sm:px-8 py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Plug in the rest, <span className="font-display-serif text-[1.08em] text-orange-600">as you grow</span>.
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {more.map((s, i) => (
              <Reveal key={s.id} delay={i * 80} className="min-w-0">
                <Link
                  to={`/services/${s.id}`}
                  onMouseMove={trackSpot}
                  className="spot group flex flex-col h-full rounded-2xl bg-white ring-1 ring-black/5 overflow-hidden hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] transition-all duration-300"
                >
                  <div className={`${moreTheme[s.id] ?? "bg-stone-50"} p-4 pb-0`}>
                    <div className="aspect-[16/10] overflow-hidden rounded-t-xl border border-b-0 border-black/5 bg-white shadow-sm">
                      <img
                        src={s.image}
                        alt={s.shortName}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-semibold text-slate-400">{s.categoryLabel}</span>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{s.shortName}</h3>
                    <p className="mt-2 text-sm text-slate-500 leading-relaxed flex-1">{s.tagline}</p>
                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="text-slate-500">
                        from <span className="font-semibold text-slate-900">{firstPrice(s)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                        Learn more <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 6. PACKAGES ═══════════ */}
      <section id="packages" className="px-4 sm:px-8 py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                One price. <span className="font-display-serif text-[1.08em] text-orange-600">Everything</span> included.
              </h2>
              <p className="mt-5 text-lg text-slate-500">
                Pre-integrated bundles, deployed in 24–48 hours with a dedicated onboarding engineer.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {bundledPackages.map((pkg, i) => {
              const rec = pkg.popular;
              return (
                <Reveal key={pkg.id} delay={i * 80} className="min-w-0">
                  <div
                    onMouseMove={trackSpot}
                    className={`spot relative h-full flex flex-col rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
                      rec
                        ? "bg-orange-50/70 border-transparent shadow-[0_20px_50px_-25px_rgba(234,88,12,0.35)]"
                        : "bg-white ring-1 ring-black/5"
                    }`}
                  >
                    {rec && <span className="text-sm font-semibold text-orange-600 mb-2">Most popular</span>}
                    <h3 className="text-lg font-semibold tracking-tight">{pkg.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">{pkg.tagline}</p>
                    <div className="mt-7 flex items-baseline gap-1.5">
                      <span className="text-4xl font-semibold tracking-tight">{pkg.monthlyFee.split(" ")[0]}</span>
                      <span className="text-sm text-slate-400">/ month</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-400">One-time setup {pkg.setupFee}</div>
                    <ul className="mt-7 pt-7 border-t border-stone-200 space-y-3 flex-1">
                      {pkg.includedServices.map((m) => (
                        <li key={m.serviceName} className="flex gap-2.5 text-sm">
                          <Check className="mt-0.5 w-4 h-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                          <span className="text-slate-700">
                            <span className="font-medium">{m.serviceName}</span>
                            <span className="text-slate-400"> · {m.tier}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(`Hi Numberwale Tech! I want to deploy the "${pkg.name}" (${pkg.monthlyFee}). Please share details.`)}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn-arrow mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg text-sm font-semibold text-white transition-colors ${
                        rec ? "bg-orange-600 hover:bg-orange-700" : "bg-slate-900 hover:bg-orange-600"
                      }`}
                    >
                      {pkg.ctaText} <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-12 text-center text-sm text-slate-500">
            Need something specific?{" "}
            <Link to="/pricing" className="font-semibold text-slate-900 underline underline-offset-4 decoration-stone-300 hover:decoration-orange-500">
              Build a custom plan
            </Link>
          </p>
        </div>
      </section>

      {/* ═══════════ 7. TESTIMONIALS ═══════════ */}
      <section className="bg-[#fff6ea] px-4 sm:px-8 py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Teams that run on <span className="font-display-serif text-[1.08em] text-orange-600">TechWale</span>.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80} className="min-w-0">
                <figure
                  onMouseMove={trackSpot}
                  className={`spot h-full flex flex-col rounded-2xl ${quoteBg[i % 3]} p-8 transition-transform duration-300 hover:-translate-y-1.5 `}
                >
                  <Quote className="w-7 h-7 text-slate-900/70" />
                  <blockquote className="mt-5 text-[15px] text-slate-800 leading-relaxed flex-1">{t.text}</blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-black/10 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold">
                      {t.avatarLetter}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{t.name}</div>
                      <div className="text-xs text-slate-600 truncate">{t.role}, {t.company}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 8. WHY ═══════════ */}
      <section className="px-4 sm:px-8 py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Software you <span className="font-display-serif text-[1.08em] text-orange-600">own</span>, not rent.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: IndianRupee, title: "Zero per-user taxes", body: "Stop paying ₹1,500 a month for every employee login. Licensing is flat, however large your team grows.", bg: "bg-orange-50", ic: "bg-orange-500" },
              { icon: ShieldCheck, title: "100% data sovereignty", body: "Conversations, leads and financials stay in your own private database, never in a third-party cloud.", bg: "bg-emerald-50", ic: "bg-emerald-500" },
              { icon: Server, title: "Built to run at scale", body: "Engineered by the team that operates high-throughput telecom and e-commerce platforms every day.", bg: "bg-sky-50", ic: "bg-sky-500" },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="min-w-0">
                <div onMouseMove={trackSpot} className={`spot h-full rounded-2xl ${p.bg} p-8 sm:p-9 transition-transform duration-300 hover:-translate-y-1.5`}>
                  <span className={`w-12 h-12 rounded-xl ${p.ic} text-white flex items-center justify-center`}>
                    <p.icon className="w-6 h-6" />
                  </span>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 9. FAQ ═══════════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-32">
        <div className="max-w-[860px] mx-auto">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                Questions, <span className="font-display-serif text-[1.08em] text-orange-600">answered</span>.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <FAQAccordion items={homeFaqs} />
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 10. CTA ═══════════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-32">
        <Reveal>
          <div className="relative max-w-[1200px] mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white overflow-hidden px-6 sm:px-16 py-16 sm:py-24 text-center">
            <div className="absolute -top-24 right-1/4 w-72 h-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] max-w-3xl mx-auto">
                Ready to put your business on{" "}
                <span className="font-display-serif text-[1.1em]">autopilot</span>?
              </h2>
              <p className="mt-5 text-lg text-white/85 max-w-xl mx-auto">
                Talk directly to the engineers who will build it. Free demo, no commitment.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={waLink("Hi Numberwale Tech! I want to schedule a live demo walkthrough of your platforms.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition-colors shadow-lg shadow-emerald-900/10"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="btn-arrow inline-flex items-center gap-2 px-6 py-3.5 rounded-lg ring-1 ring-white/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Request a proposal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
