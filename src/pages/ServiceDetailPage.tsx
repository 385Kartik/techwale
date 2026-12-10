import React, { useEffect, useState } from "react";
import { BillingToggle, PlanPrice, PricingNotes, planPrice, planPriceText, yearlySaving, type BillingPeriod } from "@/components/PlanPricing";
import { WhatsAppIcon } from "@/components/Icons";
import { useParams, Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import { serviceDetailsExtras } from "@/data/serviceDetailsExtras";
import { plainCopy, plainFeatures, plainExplainer, defaultCopy, getStartedSteps } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { BrowserFrame } from "@/components/BrowserFrame";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/Reveal";
import { catalog } from "@/data/seo-pages";
import imageSizes from "@/data/imageSizes.json";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  Users,
  Zap,
  ShieldCheck,
  Bell,
  BarChart3,
  Layers,
  ChevronDown,
} from "lucide-react";

interface ServiceDetailPageProps {
  serviceId?: string;
}

const featureIcons = [Users, Zap, ShieldCheck, Bell, BarChart3, Layers];

const split = (f: string) => {
  const i = f.indexOf(":");
  return i > 0 ? { title: f.slice(0, i).trim(), desc: f.slice(i + 1).trim() } : { title: f, desc: "" };
};

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId: propServiceId }) => {
  const { id: paramId } = useParams<{ id: string }>();
  const currentId = propServiceId || paramId || "";
  const service = servicesData.find((s) => s.id === currentId);
  const extras = serviceDetailsExtras[currentId];
  const [period, setPeriod] = useState<BillingPeriod>("yearly");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [currentId]);

  if (!service) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold">Platform not found</h1>
        <p className="mt-3 text-slate-500">This page doesn't exist or has moved.</p>
        <Link to="/services" className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> All platforms
        </Link>
      </div>
    );
  }

  const copy = plainCopy[service.id] ?? defaultCopy;
  const { accent } = copy;
  const features = plainFeatures[service.id] ?? service.features.map(split);
  const explainer = plainExplainer[service.id];
  const demoLink = waLink(`Hi TechWale team! I'd like a quick demo of ${service.shortName}.`);
  const startPlan = service.plans[0];
  const startPrice = startPlan ? (startPlan.billing ? `${planPrice(startPlan, "yearly").price} / mo` : startPlan.monthlyFee) : undefined;
  const hasBilling = service.plans.some((p) => p.billing);
  const at = servicesData.indexOf(service);
  const others = [1, 2, 3].map((n) => servicesData[(at + n) % servicesData.length]);
  const isPhone = service.mockupType === "phone";

  return (
    <div className="w-full bg-paper text-ink">
      {/* ═══════ 1. HERO ═══════ */}
      <section className="relative -mt-[68px] sm:-mt-[72px] bg-paper overflow-hidden">
        <FluidGradientBackground />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 pt-32 sm:pt-40 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="min-w-0 lg:col-span-5">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link to="/" className="hover:text-slate-900">Home</Link> /{" "}
              <Link to="/services" className="hover:text-slate-900">Platforms</Link> /{" "}
              <span className="text-slate-900">{service.shortName}</span>
            </nav>
            <p className={`mt-6 text-sm font-semibold ${accent.text}`}>{service.shortName}</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.06]">{copy.headline}</h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">{copy.sub}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={demoLink}
                target="_blank"
                rel="noreferrer"
                className={`btn-arrow inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white text-sm font-semibold transition-colors bg-leaf hover:bg-[#095c42]`}
              >
                <WhatsAppIcon className="w-4 h-4" /> Book a free demo
              </a>
              <a href="#pricing" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-slate-900 ring-1 ring-black/10 hover:bg-white transition-colors">
                See pricing
              </a>
            </div>
            {startPrice && (
              <p className="mt-5 text-sm text-slate-500">
                Starts at <span className="font-semibold text-slate-900">{startPrice}</span>{startPlan?.billing ? " on yearly billing" : ""}. {startPlan?.setupFee === "Free" ? "No setup fee." : "No hidden charges."}
              </p>
            )}
          </div>

          <div className="min-w-0 lg:col-span-7">
            {isPhone ? (
              <img src={service.image} width={imageSizes[service.image as keyof typeof imageSizes]?.[0]} height={imageSizes[service.image as keyof typeof imageSizes]?.[1]} alt={`${service.shortName} preview`} className="mx-auto w-full h-auto max-w-[380px] rounded-2xl shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35)]" />
            ) : (
              <BrowserFrame priority src={service.image} alt={`${service.title} dashboard screenshot`} url={service.previewSubtitle} />
            )}
          </div>
        </div>
      </section>

      {/* ═══════ 2. KEY NUMBERS ═══════ */}
      {extras?.keyBenefits && (
        <section className="px-4 sm:px-8 py-16 sm:py-20 border-b border-black/5">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {extras.keyBenefits.map((b) => (
              <Reveal key={b.label}>
                <div className="text-4xl sm:text-5xl font-semibold tracking-tight">{b.stat}</div>
                <div className="mt-2 font-semibold">{b.label}</div>
                <p className="mt-1 text-sm text-slate-500 leading-relaxed">{b.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ═══════ 3. BEFORE / AFTER ═══════ */}
      {extras?.painPoints && (
        <section className="px-4 sm:px-8 py-24 sm:py-28">
          <div className="max-w-[1000px] mx-auto">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-center">
                What changes when you use {service.shortName}
              </h2>
              <p className="mt-4 text-center text-lg text-slate-500">The everyday problems it removes</p>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 text-sm font-semibold px-1">
              <div className="text-slate-400">Without {service.shortName}</div>
              <div className={accent.text}>With {service.shortName}</div>
            </div>
            <div className="mt-3 space-y-3">
              {extras.painPoints.map((p, i) => (
                <Reveal key={i}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                    <div className="rounded-xl bg-paper-2 p-5 flex gap-3">
                      <X className="w-5 h-5 shrink-0 text-slate-400 mt-0.5" />
                      <p className="text-slate-600 leading-relaxed">{p.without}</p>
                    </div>
                    <div className="rounded-xl bg-bubble p-5 flex gap-3">
                      <Check className="w-5 h-5 shrink-0 mt-0.5 text-leaf" strokeWidth={2.5} />
                      <p className="text-slate-800 leading-relaxed">{p.with}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ 4. FEATURES ═══════ */}
      <section className={`px-4 sm:px-8 py-24 sm:py-28 ${accent.soft}`}>
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">What you can do with it</h2>
              <p className="mt-4 text-lg text-slate-600">Everything below is included in your plan</p>
            </div>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = featureIcons[i % featureIcons.length];
              return (
                <Reveal key={f.title} delay={(i % 3) * 70} className="min-w-0">
                  <div className="h-full rounded-xl bg-white p-7">
                    <span className={`w-11 h-11 rounded-lg flex items-center justify-center ${accent.ring}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
                    {f.desc && <p className="mt-2 text-slate-600 leading-relaxed">{f.desc}</p>}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ 4b. EXPLAINER ═══════ */}
      {explainer && (
        <section className="px-4 sm:px-8 py-24 sm:py-28 border-b border-black/5">
          <div className="max-w-[860px] mx-auto">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">{explainer.heading}</h2>
            </Reveal>
            <div className="mt-8 space-y-5 text-lg text-slate-600 leading-relaxed">
              {explainer.paragraphs.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label={`${service.shortName} capabilities`}>
              {explainer.terms.map((t) => (
                <li key={t} className="px-3 py-1.5 rounded-full bg-paper-2 text-sm font-medium text-slate-700">{t}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ═══════ 5. WHO IT'S FOR ═══════ */}
      {extras?.useCases && (
        <section className="px-4 sm:px-8 py-24 sm:py-28">
          <div className="max-w-[1200px] mx-auto">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">Who uses it</h2>
                <p className="mt-4 text-lg text-slate-500">{service.targetAudience}</p>
              </div>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
              {extras.useCases.map((u, i) => (
                <Reveal key={u.title} delay={i * 70} className="min-w-0">
                  <div className="h-full rounded-xl ring-1 ring-black/5 p-7 hover:shadow-[var(--shadow-lift)] transition-[color,background-color,box-shadow,opacity] duration-300">
                    <h3 className="text-lg font-semibold tracking-tight">{u.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{u.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ 6. HOW TO GET STARTED ═══════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-28">
        <div className="max-w-[1200px] mx-auto rounded-2xl bg-paper-2 px-6 sm:px-14 py-14 sm:py-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">How to get started</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {getStartedSteps.map((st, i) => (
              <div key={st.title}>
                <div className={`text-5xl font-semibold ${accent.text}`}>{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{st.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{st.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ 7. PRICING ═══════ */}
      <section id="pricing" className="px-4 sm:px-8 pb-24 sm:pb-28 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">Simple, honest pricing</h2>
              <p className="mt-4 text-lg text-slate-500">{hasBilling ? "Pay yearly for the lowest price. Switch the billing period to compare." : "One clear monthly price per plan."}</p>
              {hasBilling && (
                <div className="mt-6 flex justify-center">
                  <BillingToggle value={period} onChange={setPeriod} saving={yearlySaving(service.plans)} />
                </div>
              )}
            </div>
          </Reveal>
          <div className={`mt-12 grid grid-cols-1 gap-6 ${service.plans.length >= 3 ? "md:grid-cols-3" : service.plans.length === 2 ? "md:grid-cols-2 max-w-3xl mx-auto" : "max-w-md mx-auto"}`}>
            {service.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 70} className="min-w-0">
                <div className={`h-full flex flex-col rounded-2xl p-8 ${plan.recommended ? "bg-haldi/40 shadow-[var(--shadow-lift)]" : "bg-white ring-1 ring-black/5"}`}>
                  {plan.recommended && <span className="text-sm font-semibold text-chili-ink mb-2">Most popular</span>}
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <div className="mt-5">
                    <PlanPrice plan={plan} period={period} large />
                  </div>
                  <ul className="mt-6 pt-6 border-t border-black/5 space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-slate-700">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" strokeWidth={2.5} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Hi TechWale team! I want to start with the "${plan.name}" plan (${planPriceText(plan, period)}) of ${service.shortName}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn-arrow mt-8 inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${plan.recommended ? "bg-leaf hover:bg-[#095c42]" : "bg-ink hover:bg-leaf"}`}
                  >
                    Choose {plan.name} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <PricingNotes notes={service.pricingNotes} className="mt-8 max-w-3xl mx-auto" />
        </div>
      </section>

      {/* ═══════ 8. WHAT'S INCLUDED ═══════ */}
      {service.deliverables.length > 0 && (
        <section className="px-4 sm:px-8 pb-24 sm:pb-28">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">What you get with every plan</h2>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
              {service.deliverables.slice(0, 8).map((d) => (
                <li key={d} className="flex gap-3 text-slate-700 leading-relaxed">
                  <Check className={`w-5 h-5 shrink-0 mt-0.5 ${accent.text}`} strokeWidth={2.5} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ═══════ 9. FAQ ═══════ */}
      {extras?.faqs && extras.faqs.length > 0 && (
        <section className="px-4 sm:px-8 pb-24 sm:pb-28">
          <div className="max-w-[860px] mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1] text-center">Frequently asked questions</h2>
            <div className="mt-10">
              <FAQAccordion items={extras.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
            </div>
          </div>
        </section>
      )}

      {/* ═══════ 10. TECHNICAL DETAILS (collapsed) ═══════ */}
      <section className="px-4 sm:px-8 pb-24 sm:pb-28">
        <div className="max-w-[860px] mx-auto">
          <details className="group rounded-xl ring-1 ring-black/5 open:shadow-[var(--shadow-soft)]">
            <summary className="flex items-center justify-between cursor-pointer list-none px-6 py-5">
              <span className="font-semibold">Technical details</span>
              <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-6 pb-6 space-y-5 text-sm text-slate-600 leading-relaxed">
              {service.architectureNotes && <p>{service.architectureNotes}</p>}
              {service.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((t) => (
                    <span key={t} className="px-2 py-1 rounded bg-paper-2 text-slate-700 text-xs font-medium">{t}</span>
                  ))}
                </div>
              )}
              {extras?.techSpecs && (
                <dl className="divide-y divide-black/5">
                  {extras.techSpecs.map((t) => (
                    <div key={t.label} className="py-3 grid sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="font-semibold text-slate-900">{t.label}</dt>
                      <dd className="sm:col-span-2">
                        <span className="text-slate-900">{t.value}</span>
                        <span className="block text-slate-500">{t.detail}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </details>
        </div>
      </section>

      {/* ═══════ 11. OTHER PLATFORMS ═══════ */}
      <section className="bg-paper px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.035em]">Works great with</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {others.map((o) => {
              const c = plainCopy[o.id] ?? defaultCopy;
              return (
                <Link key={o.id} to={`/services/${o.id}`} className="group rounded-xl bg-white p-6 hover:shadow-[var(--shadow-lift)] transition-[color,background-color,box-shadow,opacity] duration-300">
                  <h3 className="text-lg font-semibold tracking-tight">{o.shortName}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{c.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold group-hover:text-chili-ink transition-colors">
                    Learn more <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ 11b. Guides and use cases that feature this platform ═══════ */}
      {(() => {
        const docs = catalog.filter((d) => d.products.includes(service.id));
        if (!docs.length) return null;
        const kind = { solution: "Solution", industry: "Industry", guide: "Guide" } as const;
        return (
          <section className="px-4 sm:px-8 pt-20 sm:pt-24">
            <div className="max-w-[1200px] mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1]">
                Guides and use cases for {service.shortName}
              </h2>
              <ul className="mt-8 border-t-2 border-ink">
                {docs.map((d) => (
                  <li key={d.path} className="border-b border-ink/15">
                    <Link to={d.path} className="group flex items-center gap-4 py-5 px-2 -mx-2 rounded-lg hover:bg-haldi/35 transition-colors">
                      <span className="w-24 shrink-0 text-sm text-slate-500">{kind[d.kind]}</span>
                      <span className="font-display text-xl sm:text-2xl font-bold">{d.name}</span>
                      <ArrowUpRight className="ml-auto w-6 h-6 shrink-0 transition-transform group-hover:rotate-45" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })()}

      {/* ═══════ 12. CTA ═══════ */}
      <section className="px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto rounded-2xl bg-leaf text-white px-6 sm:px-16 py-14 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.1] max-w-2xl mx-auto">
            Want to see {service.shortName} in action?
          </h2>
          <p className="mt-4 text-lg text-white/85 max-w-xl mx-auto">Message us on WhatsApp for a free walkthrough. No commitment.</p>
          <a
            href={demoLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-leaf text-sm font-semibold hover:bg-bubble transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
