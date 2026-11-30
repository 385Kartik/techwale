import React from "react";

/** Page header: big display headline with one highlighted phrase, one sentence under it. */
export const PageHero: React.FC<{ title: string; accent: string; sub: string; children?: React.ReactNode }> = ({
  title,
  accent,
  sub,
  children,
}) => (
  <section className="-mt-[68px] sm:-mt-[72px] bg-paper">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-36 sm:pt-44 pb-16 sm:pb-20">
      <h1 className="display text-[clamp(2.9rem,7vw,6rem)] max-w-5xl">
        {title} <span className="mark">{accent}</span>
      </h1>
      <p className="mt-8 text-lg sm:text-xl text-slate-700 max-w-2xl leading-relaxed">{sub}</p>
      {children}
    </div>
  </section>
);

/** Haldi call-to-action used at the end of pages. */
export const WhatsAppBanner: React.FC<{ title: string; sub: string; href: string; icon: React.ReactNode }> = ({
  title,
  sub,
  href,
  icon,
}) => (
  <section className="py-20 sm:py-24">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
      <div className="rounded-2xl bg-haldi px-6 sm:px-14 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">{title}</h2>
          <p className="mt-4 text-lg text-ink/80 max-w-xl">{sub}</p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
          >
            {icon} Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>
);
