import React from "react";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { PageHero, WhatsAppBanner } from "@/components/PageHero";
import { ProductIcon } from "@/components/ProductIcon";
import { problems } from "@/components/ChatFinder";
import { WhatsAppIcon } from "@/components/Icons";
import { ArrowUpRight } from "lucide-react";

export const ServicesPage: React.FC = () => (
  <div className="w-full bg-paper text-ink">
    <PageHero
      title="Seven tools for businesses that live on"
      accent="WhatsApp"
      sub="Pick the one that fixes today's problem, or combine them as you grow. Clear monthly plans with no hidden charges, and no setup fee on most platforms."
    />

    <section className="pb-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <ul className="border-t-2 border-ink">
          {servicesData.map((s, i) => (
            <li key={s.id} className="border-b border-ink/15">
              <Link
                to={`/services/${s.id}`}
                className="group grid grid-cols-12 gap-x-6 gap-y-4 items-center py-8 sm:py-10 px-2 -mx-2 rounded-lg hover:bg-haldi/35 transition-colors"
              >
                <span className="col-span-12 lg:col-span-1 font-mono text-sm text-slate-500">0{i + 1}</span>
                <div className="col-span-12 lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <ProductIcon id={s.id} />
                    <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em]">{s.shortName}</h2>
                  </div>
                  <p className="mt-3 text-slate-600 text-lg">
                    For when “{problems[s.id]}”
                  </p>
                </div>
                <div className="col-span-12 sm:col-span-7 lg:col-span-4">
                  <p className="text-slate-700 leading-relaxed">{(plainCopy[s.id] ?? defaultCopy).short}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    from <strong className="text-ink">{s.plans[0]?.monthlyFee}</strong>
                  </p>
                </div>
                <div className="hidden sm:flex col-span-5 lg:col-span-2 items-center justify-end gap-4">
                  <img src={s.image.replace(/\.webp$/, "-thumb.webp")} width={224} height={160} alt={`${s.title} dashboard preview`} loading="lazy" decoding="async" className="hidden md:block w-28 h-20 rounded-lg object-cover object-top ring-1 ring-ink/10" />
                  <ArrowUpRight className="w-8 h-8 shrink-0 transition-transform group-hover:rotate-45" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <WhatsAppBanner
      title="Not sure which one?"
      sub="Tell us about your team on WhatsApp and we will suggest the right setup, free."
      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent("Hi TechWale! Can you help me choose the right platform?")}`}
      icon={<WhatsAppIcon className="w-5 h-5" />}
    />
  </div>
);
