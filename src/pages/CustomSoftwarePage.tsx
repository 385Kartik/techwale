import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCheck, Code2, Cpu, Database, Layers } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ManagedPricing } from "@/components/ManagedPricing";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { customSoftwareFaqs } from "@/data/compareData";
import { servicesData } from "@/data/services";

const waLink = (text: string) =>
  `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(text)}`;

const capabilities = [
  {
    icon: Layers,
    title: "Custom CRM & GST ERP Software",
    desc: "Tailor-made lead pipelines, GST & TDS invoicing, vendor ledgers, role-based access, and real-time margin reporting for Indian trading, manufacturing, and service businesses.",
  },
  {
    icon: Cpu,
    title: "WhatsApp Business API & AI Automation",
    desc: "Official Meta Cloud API shared inboxes, Hinglish/Hindi AI sales chatbots, automated stock & price parsers, and Tally/Shopify webhook integrations.",
  },
  {
    icon: Database,
    title: "Dedicated Private Databases",
    desc: "Unlike shared SaaS tools, your ERP, CRM, and chat histories live in your own isolated PostgreSQL database with automated daily backups.",
  },
  {
    icon: Code2,
    title: "Storefronts & Chrome Extensions",
    desc: "Sub-second e-commerce web apps with UPI/Razorpay checkout and custom Chrome extensions for marketplace price tracking and bulk form automation.",
  },
];

export const CustomSoftwarePage: React.FC = () => {
  return (
    <div className="w-full bg-paper text-ink">
      <PageHero
        title="Custom Software, CRM & ERP Development in Mumbai."
        accent="Live in days, not months"
        sub="Built by the engineers behind Numberwale.com. Start with 7 battle-tested platforms or commission custom business software tailored to your exact operations."
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={waLink("Hi TechWale! I want to discuss custom software / ERP / CRM development for my business.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Talk to a Mumbai engineer
          </a>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-leaf"
          >
            Browse 7 ready platforms <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl max-w-2xl">
            Why Indian businesses choose TechWale over traditional software agencies
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="bg-white rounded-2xl p-7 ring-1 ring-black/5">
                  <div className="w-11 h-11 rounded-xl bg-haldi flex items-center justify-center text-ink">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold">{cap.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 px-4 sm:px-8 pb-20 sm:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <ManagedPricing />
        </div>
      </section>

      <section className="px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl">Ready-made building blocks you can customize</h2>
          <p className="mt-3 text-slate-600 text-lg max-w-2xl">
            Instead of paying an agency to code login screens and GST billing from scratch, start from our proven modules:
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="group bg-paper-2 hover:bg-haldi/40 rounded-2xl p-6 transition-colors ring-1 ring-black/5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold">{s.shortName}</h3>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{s.tagline}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                  <CheckCheck className="w-3.5 h-3.5" /> From {s.plans[0]?.monthlyFee}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-[900px] mx-auto">
          <h2 className="display text-3xl sm:text-4xl mb-10">Custom software & ERP FAQs</h2>
          <FAQAccordion items={customSoftwareFaqs} />
        </div>
      </section>
    </div>
  );
};
