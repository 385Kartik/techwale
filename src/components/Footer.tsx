import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { companyContact } from "@/data/company";
import { servicesData } from "@/data/services";
import { WhatsAppIcon } from "@/components/Icons";
import { appLogins } from "@/data/appLogins";
import { solutionMetas, industryMetas, guideMetas } from "@/data/seo-pages";


const CURRENT_YEAR = new Date().getFullYear();

const company = [
  ["All platforms", "/services"],
  ["Pricing", "/pricing"],
  ["Free WhatsApp Tools", "/tools"],
  ["Custom Software Mumbai", "/custom-software"],
  ["About us", "/about"],
  ["Tech stack", "/integrations"],
  ["Contact", "/contact"],
];

const head = "font-display text-lg font-bold";
const link = "text-[15px] text-ink/70 hover:text-ink hover:underline decoration-haldi decoration-2 underline-offset-4";

export const Footer: React.FC = () => (
  <footer className="w-full bg-paper-2 text-ink overflow-hidden">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20">
      <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-4">
          <p className="font-display text-2xl font-bold leading-tight max-w-xs">WhatsApp tools and business software for Indian businesses.</p>
          <a
            href={companyContact.socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-leaf hover:bg-[#095c42] text-white text-sm font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> {companyContact.phonePrimary}
          </a>
          <p className="mt-4 text-sm text-ink/60">
            {companyContact.location}
            <br />
            <a href={`mailto:${companyContact.email}`} className="hover:text-ink">{companyContact.email}</a>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            <a href={companyContact.socials.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn</a>
            <a href={companyContact.socials.instagram} target="_blank" rel="noreferrer" className={link}>Instagram</a>
            <a href={companyContact.socials.facebook} target="_blank" rel="noreferrer" className={link}>Facebook</a>
            <a href={companyContact.socials.google} target="_blank" rel="noreferrer" className={link}>Google reviews</a>
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className={head}>Platforms</h2>
          <ul className="mt-4 space-y-2.5">
            {servicesData.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`} className={link}>{s.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className={head}>Company</h2>
          <ul className="mt-4 space-y-2.5">
            {company.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className={link}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className={head}>Log in</h2>
          <ul className="mt-4 space-y-2.5">
            {appLogins.map((c) => (
              <li key={c.id}>
                <a href={c.url} target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-1`}>
                  {c.name} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-10 border-t border-ink/10 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {[
          { title: "WhatsApp solutions", hub: undefined, docs: solutionMetas },
          { title: "Industries", hub: "/industries", docs: industryMetas },
          { title: "Guides", hub: "/guides", docs: guideMetas },
        ].map((col) => (
          <div key={col.title}>
            <h2 className={head}>
              {col.hub ? <Link to={col.hub} className="hover:underline decoration-haldi decoration-2 underline-offset-4">{col.title}</Link> : col.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {col.docs.map((d) => (
                <li key={d.path}>
                  <Link to={d.path} className={link}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-ink/60">
        <div>© {CURRENT_YEAR} TechWale. Building Business with Technology</div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/legal/privacy-policy" className="hover:text-ink">Privacy</Link>
          <Link to="/legal/terms-and-conditions" className="hover:text-ink">Terms</Link>
          <Link to="/legal/refund-policy" className="hover:text-ink">Refunds</Link>
          <Link to="/legal/service-level-agreement" className="hover:text-ink">SLA</Link>
          <Link to="/legal/trust-and-safety" className="hover:text-ink">Trust and safety</Link>
        </div>
      </div>
    </div>

    {/* giant wordmark */}
    <div aria-hidden="true" className="mt-6 select-none font-display font-bold leading-[0.78] tracking-[-0.06em] text-center text-[clamp(5rem,24vw,22rem)] text-ink translate-y-[6%]">
      TechWale
    </div>
  </footer>
);
