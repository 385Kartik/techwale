import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, WhatsAppBanner } from "@/components/PageHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ProductIcon } from "@/components/ProductIcon";
import { RichText } from "@/components/RichText";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { getMeta, hubs, isHub, type DocSection, type SeoDoc } from "@/data/seo-pages";
import { getDoc } from "@/data/seo-pages/content";
import { NotFoundPage } from "@/pages/NotFoundPage";

const waLink = (text: string) => `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Breadcrumb trail: guides and industries sit under their hubs, solutions sit at the top level. */
const trailOf = (doc: SeoDoc): [string, string][] => [
  ["Home", "/"],
  ...(doc.kind === "guide" ? [["Guides", "/guides"] as [string, string]] : doc.kind === "industry" ? [["Industries", "/industries"] as [string, string]] : []),
  [doc.name, doc.path],
];

const Crumbs: React.FC<{ trail: [string, string][] }> = ({ trail }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
    {trail.map(([name, path], i) => (
      <span key={path}>
        {i > 0 && <span className="mx-2 text-slate-400">/</span>}
        {i < trail.length - 1 ? (
          <Link to={path} className="hover:text-ink hover:underline decoration-haldi decoration-2 underline-offset-4">{name}</Link>
        ) : (
          <span aria-current="page" className="text-ink">{name}</span>
        )}
      </span>
    ))}
  </nav>
);

const CtaRow: React.FC<{ waText: string }> = ({ waText }) => (
  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
    <a
      href={waLink(waText)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
    >
      <WhatsAppIcon className="w-4 h-4" /> Get a free demo on WhatsApp
    </a>
    <Link to="/pricing" className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf">
      See plans <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);

const Section: React.FC<{ s: DocSection; id?: string }> = ({ s, id }) => (
  <section id={id} className="scroll-mt-28">
    <h2 className="display text-3xl sm:text-4xl">{s.heading}</h2>
    {s.body?.slice(0, s.bullets || s.steps ? 1 : undefined).map((p, i) => (
      <p key={i} className="mt-5 text-lg text-slate-700 leading-relaxed"><RichText text={p} /></p>
    ))}
    {s.bullets && (
      <ul className="mt-6 space-y-3">
        {s.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-lg text-slate-700 leading-relaxed">
            <span aria-hidden className="mt-[0.7em] w-2 h-2 shrink-0 rounded-full bg-leaf" />
            <span><RichText text={b} /></span>
          </li>
        ))}
      </ul>
    )}
    {s.steps && (
      <ol className="mt-8 space-y-6">
        {s.steps.map((st, i) => (
          <li key={i} className="grid grid-cols-[3rem_1fr] gap-4">
            <span className="font-display text-4xl font-bold text-chili leading-none">{i + 1}</span>
            <div>
              <h3 className="font-display text-xl font-bold">{st.title}</h3>
              <p className="mt-1.5 text-slate-700 leading-relaxed"><RichText text={st.body} /></p>
            </div>
          </li>
        ))}
      </ol>
    )}
    {(s.bullets || s.steps) &&
      s.body?.slice(1).map((p, i) => (
        <p key={i} className="mt-5 text-lg text-slate-700 leading-relaxed"><RichText text={p} /></p>
      ))}
  </section>
);

const Products: React.FC<{ ids: string[] }> = ({ ids }) => {
  const list = ids.map((id) => servicesData.find((s) => s.id === id)).filter((s) => s !== undefined);
  return (
    <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="display text-3xl sm:text-4xl">The TechWale platforms behind it</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {list.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`} className="group bg-white rounded-2xl p-6 ring-1 ring-black/5 hover:ring-ink/30 transition">
              <div className="flex items-center gap-4">
                <ProductIcon id={s.id} />
                <h3 className="font-display text-2xl font-bold">{s.shortName}</h3>
                <ArrowUpRight className="ml-auto w-5 h-5 text-slate-400 transition-transform group-hover:rotate-45 group-hover:text-ink" />
              </div>
              <p className="mt-4 text-slate-700 leading-relaxed">{(plainCopy[s.id] ?? defaultCopy).short}</p>
              <p className="mt-3 text-sm text-slate-500">from <strong className="text-ink">{s.plans[0]?.monthlyFee}</strong></p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const Related: React.FC<{ paths: string[] }> = ({ paths }) => {
  const items = paths.map((p) => {
    const d = getMeta(p);
    if (d) return { path: p, name: d.name, sub: d.kind === "guide" ? "Guide" : d.kind === "industry" ? "Industry" : "Solution" };
    if (p === "/pricing") return { path: p, name: "Plans and pricing", sub: "Pricing" };
    return null;
  });
  return (
    <section className="px-4 sm:px-8 pt-20 sm:pt-24">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="display text-3xl sm:text-4xl">Keep reading</h2>
        <ul className="mt-8 border-t-2 border-ink">
          {items.map(
            (it) =>
              it && (
                <li key={it.path} className="border-b border-ink/15">
                  <Link to={it.path} className="group flex items-center gap-4 py-5 px-2 -mx-2 rounded-lg hover:bg-haldi/35 transition-colors">
                    <span className="w-24 shrink-0 text-sm text-slate-500">{it.sub}</span>
                    <span className="font-display text-xl sm:text-2xl font-bold">{it.name}</span>
                    <ArrowUpRight className="ml-auto w-6 h-6 shrink-0 transition-transform group-hover:rotate-45" />
                  </Link>
                </li>
              )
          )}
        </ul>
      </div>
    </section>
  );
};

const Faqs: React.FC<{ doc: SeoDoc }> = ({ doc }) => (
  <section className="px-4 sm:px-8 pt-20 sm:pt-24">
    <div className="max-w-[900px] mx-auto">
      <h2 className="display text-3xl sm:text-4xl mb-10">Questions people ask</h2>
      <FAQAccordion items={doc.faqs} />
    </div>
  </section>
);

const Updated: React.FC<{ doc: SeoDoc }> = ({ doc }) => (
  <p className="mt-6 text-sm text-slate-500">
    By the TechWale team, Mumbai · Updated <time dateTime={doc.updated}>{longDate(doc.updated)}</time>
    {doc.kind === "guide" && ` · ${doc.readMinutes} min read`}
  </p>
);

const Hero: React.FC<{ doc: SeoDoc }> = ({ doc }) => (
  <>
    <PageHero title={doc.h1} accent={doc.accent} sub={doc.sub}>
      <CtaRow waText={doc.waText} />
      <Updated doc={doc} />
    </PageHero>
    <div className="bg-paper">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 -mt-6 pb-8">
        <Crumbs trail={trailOf(doc)} />
      </div>
    </div>
  </>
);

const Closing: React.FC<{ doc: SeoDoc }> = ({ doc }) => (
  <>
    <Faqs doc={doc} />
    <Related paths={doc.related} />
    <WhatsAppBanner
      title="Talk to the team that sets it up"
      sub="Tell us how your business works. An engineer replies on WhatsApp, usually the same day."
      href={waLink(doc.waText)}
      icon={<WhatsAppIcon className="w-5 h-5" />}
    />
  </>
);

const SolutionOrIndustry: React.FC<{ doc: Exclude<SeoDoc, { kind: "guide" }> }> = ({ doc }) => (
  <div className="w-full bg-paper text-ink">
    <Hero doc={doc} />

    {doc.kind === "industry" && (
      <section className="px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-4 display text-3xl sm:text-4xl">Sounds familiar?</h2>
          <ul className="lg:col-span-8 space-y-4">
            {doc.pains.map((p) => (
              <li key={p} className="max-w-xl rounded-2xl rounded-tl-sm bg-white px-5 py-4 text-lg text-slate-800 ring-1 ring-black/5 even:ml-auto even:rounded-tl-2xl even:rounded-tr-sm even:bg-bubble">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}

    <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="display text-3xl sm:text-4xl max-w-3xl">
          {doc.kind === "industry" ? `What changes for ${doc.name.toLowerCase()} teams` : `What you get with TechWale`}
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(doc.kind === "industry" ? doc.plays : doc.features).map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 ring-1 ring-black/5">
              <h3 className="font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-2.5 text-slate-700 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="px-4 sm:px-8 py-20 sm:py-24">
      <div className="max-w-[820px] mx-auto space-y-16">
        {doc.sections.map((s) => (
          <Section key={s.heading} s={s} />
        ))}
      </div>
    </div>

    <Products ids={doc.products} />
    <Closing doc={doc} />
  </div>
);

const Guide: React.FC<{ doc: Extract<SeoDoc, { kind: "guide" }> }> = ({ doc }) => (
  <div className="w-full bg-paper text-ink">
    <Hero doc={doc} />
    <div className="px-4 sm:px-8 pb-20 sm:pb-24">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="hidden lg:block lg:col-span-3">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="font-display text-lg font-bold">On this page</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {doc.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${anchor(s.heading)}`} className="text-slate-600 hover:text-ink hover:underline decoration-haldi decoration-2 underline-offset-4">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="lg:col-span-9 max-w-[820px]">
          <div className="rounded-2xl rounded-tl-sm bg-bubble px-6 py-6 sm:px-8 ring-1 ring-black/5">
            <p className="font-display text-lg font-bold">The short answer</p>
            <p className="mt-2 text-lg text-slate-800 leading-relaxed">{doc.answer}</p>
          </div>
          <div className="mt-16 space-y-16">
            {doc.sections.map((s) => (
              <Section key={s.heading} s={s} id={anchor(s.heading)} />
            ))}
          </div>
        </article>
      </div>
    </div>
    <Products ids={doc.products} />
    <Closing doc={doc} />
  </div>
);

const Hub: React.FC<{ path: keyof typeof hubs }> = ({ path }) => {
  const hub = hubs[path];
  return (
    <div className="w-full bg-paper text-ink">
      <PageHero title={hub.h1} accent={hub.accent} sub={hub.sub} />
      <section className="px-4 sm:px-8 pb-12">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-[820px] space-y-5">
            {hub.intro.map((p, i) => (
              <p key={i} className="text-lg text-slate-700 leading-relaxed"><RichText text={p} /></p>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <ul className="border-t-2 border-ink">
            {hub.docs.map((d, i) => (
              <li key={d.path} className="border-b border-ink/15">
                <Link
                  to={d.path}
                  className="group grid grid-cols-12 gap-x-6 gap-y-3 items-center py-8 px-2 -mx-2 rounded-lg hover:bg-haldi/35 transition-colors"
                >
                  <span className="col-span-12 lg:col-span-1 font-mono text-sm text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="col-span-12 lg:col-span-5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">{d.name}</h2>
                  <p className="col-span-11 lg:col-span-5 text-slate-700 leading-relaxed">{d.metaDescription}</p>
                  <ArrowUpRight className="col-span-1 justify-self-end w-8 h-8 transition-transform group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhatsAppBanner
        title="Have a question we haven't covered?"
        sub="Ask on WhatsApp. The engineers who set up these systems reply themselves."
        href={waLink("Hi TechWale! I have a question about WhatsApp for my business.")}
        icon={<WhatsAppIcon className="w-5 h-5" />}
      />
    </div>
  );
};

/** Renders any search landing page, guide or hub by its path. */
export const SeoDocPage: React.FC = () => {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (isHub(path)) return <Hub path={path} />;
  const doc = getDoc(path);
  if (!doc) return <NotFoundPage />;
  return doc.kind === "guide" ? <Guide doc={doc} /> : <SolutionOrIndustry doc={doc} />;
};
