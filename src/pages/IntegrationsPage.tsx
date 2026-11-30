import React from "react";
import { integrationsData } from "@/data/integrations";
import { companyContact } from "@/data/company";
import { PageHero, WhatsAppBanner } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ShieldCheck, Cloud, KeyRound, Monitor, Database, Bot, CreditCard } from "lucide-react";

const themes: Record<string, { bg: string; ic: string; icon: React.ComponentType<{ className?: string }> }> = {
  frontend: { bg: "bg-paper-2", ic: "bg-chili", icon: Monitor },
  "backend-db": { bg: "bg-paper-2", ic: "bg-chili", icon: Database },
  "ai-automation": { bg: "bg-paper-2", ic: "bg-chili", icon: Bot },
  "payments-cloud": { bg: "bg-paper-2", ic: "bg-chili", icon: CreditCard },
};

const assurances = [
  { icon: ShieldCheck, title: "Your data is protected", body: "Database rules stop one business from ever seeing another business's data." },
  { icon: Cloud, title: "Stays online", body: "Hosted on trusted cloud providers with automatic recovery if something fails." },
  { icon: KeyRound, title: "No lock-in", body: "We use standard tools, so you can move to your own servers whenever you like." },
];

export const IntegrationsPage: React.FC = () => (
  <div className="w-full bg-paper text-ink">
    <PageHero
      title="The trusted tools we"
      accent="build with"
      sub="We do not experiment with your money. Every platform runs on proven technology used by businesses around the world."
    />

    <section className="px-4 sm:px-8 py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto space-y-6">
        {integrationsData.map((cat) => {
          const t = themes[cat.id] ?? themes.frontend;
          return (
            <Reveal key={cat.id}>
              <div className={`rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 ${t.bg}`}>
                <div className="lg:col-span-4">
                  <span className={`w-12 h-12 rounded-xl text-white flex items-center justify-center ${t.ic}`}>
                    <t.icon className="w-6 h-6" />
                  </span>
                  <h2 className="mt-6 text-2xl sm:text-3xl font-bold tracking-[-0.035em] leading-[1.15]">{cat.name}</h2>
                  <p className="mt-3 text-slate-600 leading-relaxed">{cat.description}</p>
                </div>
                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
                  {cat.tools.map((tool) => (
                    <li key={tool.name} className="rounded-xl bg-white p-5">
                      <h3 className="font-semibold">{tool.name}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{tool.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>

    <section className="px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {assurances.map((a) => (
          <div key={a.title}>
            <a.icon className="w-7 h-7 text-chili-ink" />
            <h2 className="mt-4 text-xl font-bold tracking-[-0.03em]">{a.title}</h2>
            <p className="mt-2 text-slate-600 leading-relaxed">{a.body}</p>
          </div>
        ))}
      </div>
    </section>

    <WhatsAppBanner
      title="Need it to work with your existing tools?"
      sub="Tell us what you use today and we will check how to connect it."
      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent("Hi TechWale! I want to connect your platform with the tools I already use.")}`}
      icon={<WhatsAppIcon className="w-4 h-4" />}
    />
  </div>
);
