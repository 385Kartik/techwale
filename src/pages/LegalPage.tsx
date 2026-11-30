import React from "react";
import { useParams, Link } from "react-router-dom";
import { legalDocuments } from "@/data/legal";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { NotFoundPage } from "@/pages/NotFoundPage";

export const LegalPage: React.FC = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const doc = legalDocuments[slug];
  if (!doc) return <NotFoundPage />;

  return (
    <div className="w-full bg-paper text-ink">
      <header className="relative -mt-[68px] sm:-mt-[72px] bg-paper overflow-hidden">
        <FluidGradientBackground />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-8 pt-32 sm:pt-40 pb-12 sm:pb-16">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.08]">{doc.title}</h1>
          <p className="mt-4 text-sm text-slate-500">Last updated {doc.lastUpdated}</p>
        </div>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <nav aria-label="Policies" className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 flex lg:flex-col flex-wrap gap-1">
            {Object.values(legalDocuments).map((d) => (
              <Link
                key={d.slug}
                to={`/legal/${d.slug}`}
                aria-current={d.slug === slug ? "page" : undefined}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  d.slug === slug ? "bg-haldi text-ink" : "text-slate-600 hover:bg-paper-2 hover:text-slate-900"
                }`}
              >
                {d.title}
              </Link>
            ))}
          </div>
        </nav>

        <article className="lg:col-span-9 max-w-[70ch]">
          <p className="text-lg text-slate-700 leading-relaxed">{doc.summary}</p>
          {doc.sections.map((s) => (
            <section key={s.title} className="mt-10">
              <h2 className="text-xl font-bold tracking-[-0.03em]">{s.title}</h2>
              <p className="mt-3 text-slate-600 leading-[1.75] whitespace-pre-line">{s.body}</p>
            </section>
          ))}
          <p className="mt-14 pt-6 border-t border-black/5 text-sm text-slate-500">
            Questions about this policy?{" "}
            <Link to="/contact" className="font-semibold text-slate-900 underline underline-offset-4 decoration-haldi hover:decoration-leaf">
              Contact us
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
};
