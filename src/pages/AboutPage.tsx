import React from "react";
import { Link } from "react-router-dom";
import { companyContact, companyMetrics } from "@/data/company";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { PageHero, WhatsAppBanner } from "@/components/PageHero";
import { ProductIcon } from "@/components/ProductIcon";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight, HandHeart, KeyRound, Wrench } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";

const promises = [
  { icon: HandHeart, title: "Trust before money", body: "We tell you honestly what you need, and what you do not.", bg: "bg-paper-2", ic: "bg-chili" },
  { icon: KeyRound, title: "Your data stays yours", body: "You own your customer lists, chat history, and custom code. No lock-in.", bg: "bg-paper-2", ic: "bg-chili" },
  { icon: Wrench, title: "Direct engineer support", body: "You talk directly to the engineers who build and run your software — no ticket queues.", bg: "bg-paper-2", ic: "bg-chili" },
];

const steps = [
  { title: "Understand your business", desc: "We learn how your team works, where time is lost and what you want to achieve." },
  { title: "Plan the system", desc: "We decide what to build, how your data is stored and how it connects with your tools." },
  { title: "Design the screens", desc: "You see how it will look and work before we build it, so changes are easy." },
  { title: "Build and show you", desc: "You get a private test link every two weeks and try real working software." },
  { title: "Test carefully", desc: "We check it on phones and computers, including many people using it at the same time." },
  { title: "Go live safely", desc: "We launch it with a secure connection and daily backups." },
  { title: "Support you", desc: "A 14-day bug warranty, plus ongoing support on monthly plans." },
];

const industries = [
  "Education and campus services",
  "B2B logistics and distribution",
  "Fashion and D2C brands",
  "Electrical and appliance makers",
  "Wholesale and retail stationery",
  "Events and ticketing",
  "AI and research platforms",
  "Telecom and lead automation",
];

const h2 = "text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]";

export const AboutPage: React.FC = () => (
  <div className="w-full bg-paper text-ink">
    <PageHero
      title="Business software built to run"
      accent="on WhatsApp"
      sub="TechWale is a Mumbai-based software company from the engineering team behind Numberwale.com. We build WhatsApp tools, CRMs, online stores, and automation software that businesses rely on every day."
    />

    {/* what techwale is */}
    <section className="px-4 sm:px-8 py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-5">
          <h2 className={h2}>What TechWale is</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Most Indian businesses already run their daily sales, follow-ups, and vendor updates on WhatsApp and Excel — until chats get lost, staff use personal phones, and stock sheets fall out of sync.
          </p>
          <p className="text-slate-600 leading-relaxed">
            TechWale replaces that daily chaos with battle-tested software already running inside live commercial operations. Everything connects to one system, deploys in 24–48 hours, and runs at a flat monthly rate with zero per-user fees.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          {companyMetrics.map((m) => (
            <div key={m.label} className="rounded-2xl bg-paper-2 p-6">
              <div className="display text-4xl sm:text-5xl text-chili-ink">{m.value}</div>
              <div className="mt-2 font-semibold text-base">{m.label}</div>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {promises.map((p, i) => (
          <Reveal key={p.title} delay={i * 70} className="min-w-0 h-full">
            <div className={`h-full rounded-2xl p-8 ${p.bg}`}>
              <span className={`w-12 h-12 rounded-xl text-white flex items-center justify-center ${p.ic}`}>
                <p.icon className="w-6 h-6" />
              </span>
              <h3 className="mt-7 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* what techwale does */}
    <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className={h2}>What TechWale does</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl">
              Seven connected platforms built for real sales, vendor, billing, and e-commerce workflows — start with one or combine them together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link to="/services" className="btn-arrow inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              Explore all 7 tools <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="btn-arrow inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              See prices <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/custom-software" className="btn-arrow inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
              Custom software & ERP <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesData.map((s, i) => {
            const copy = plainCopy[s.id] ?? defaultCopy;
            return (
              <Reveal key={s.id} delay={(i % 3) * 60} className="min-w-0 h-full">
                <Link
                  to={`/services/${s.id}`}
                  className="group h-full flex flex-col justify-between rounded-2xl bg-white p-6 hover:shadow-[var(--shadow-lift)] transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ProductIcon id={s.id} />
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold tracking-tight truncate">{s.shortName}</h3>
                          <span className="text-xs text-slate-500">{s.categoryLabel}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-leaf group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">{copy.short}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/5 flex items-center justify-between text-xs text-slate-500">
                    <span>from <strong className="text-ink font-semibold">{s.plans[0]?.monthlyFee}</strong></span>
                    <span className="font-semibold text-leaf">Learn more</span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* process */}
    <section className="px-4 sm:px-8 py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className={h2}>How we work with you</h2>
            <p className="mt-4 text-lg text-slate-500">Seven clear steps, so you always know what happens next</p>
          </div>
        </div>
        <ol className="lg:col-span-8 divide-y divide-black/5">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 py-6 first:pt-0">
              <span className="w-10 h-10 shrink-0 rounded-lg bg-haldi/50 text-chili-ink font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1 text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* industries */}
    <section className="px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto rounded-2xl bg-paper-2 px-6 sm:px-14 py-12 sm:py-16">
        <h2 className={h2}>Industries we know</h2>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
          {industries.map((name) => (
            <li key={name} className="flex items-start gap-3 text-slate-700">
              <span className="mt-3 w-1.5 h-1.5 shrink-0 rounded-full bg-orange-500" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <WhatsAppBanner
      title="Want to work with us?"
      sub="Based in Mumbai, working with businesses everywhere. Say hello on WhatsApp."
      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent("Hi TechWale! I want to discuss a project.")}`}
      icon={<WhatsAppIcon className="w-4 h-4" />}
    />
  </div>
);
