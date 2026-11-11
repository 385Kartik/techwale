import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { companyContact } from "@/data/company";

const platforms = [
  { label: "WaveConnect · Team Inbox", to: "/waveconnect" },
  { label: "TeamWA · Employee Monitor", to: "/services/teamwa" },
  { label: "VendorFlow · Vendor Gateway", to: "/services/vendorflow" },
  { label: "CRM & ERP Suite", to: "/services/crm-erp" },
  { label: "Storefront Web", to: "/services/storefront" },
  { label: "AI Customer Bot", to: "/services/ai-customer-bot" },
  { label: "Chrome Extension", to: "/services/browser-extension" },
];

const consoles = [
  { label: "WaveConnect Console", href: "https://chat.wavesandwires.in" },
  { label: "Super Admin Portal", href: "https://chat.wavesandwires.in/super_admin" },
  { label: "API & Webhook Docs", href: "https://chat.wavesandwires.in/team-chat/docs.html" },
  { label: "Numberwale.com", href: "https://numberwale.com" },
];

const colHead = "text-[11px] font-mono uppercase tracking-[0.18em] text-slate-400";
const linkCls = "text-sm text-slate-600 hover:text-slate-900 transition-colors";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-stone-50 text-slate-900 border-t border-stone-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="inline-block" aria-label="TechWale Home">
              <img src="/brand/logo.png" alt="TechWale" className="h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Enterprise WhatsApp inboxes, vendor automation and business software, built for
              high-velocity teams and priced flat.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400" /> {companyContact.location}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <a href={`mailto:${companyContact.email}`} className="hover:text-slate-900 transition-colors">
                  {companyContact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <a
                  href={`tel:${companyContact.phonePrimary.replace(/\s+/g, "")}`}
                  className="hover:text-slate-900 transition-colors"
                >
                  {companyContact.phonePrimary}
                </a>
              </li>
            </ul>
            <a
              href={companyContact.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-orange-600 transition-colors"
            >
              WhatsApp support <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="md:col-span-4 space-y-5">
            <h5 className={colHead}>Platforms</h5>
            <ul className="space-y-3">
              {platforms.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className={linkCls}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-5">
            <h5 className={colHead}>Consoles &amp; docs</h5>
            <ul className="space-y-3">
              {consoles.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                    {c.label} <ArrowUpRight className="w-3 h-3 text-slate-300" />
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/pricing" className="text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors">
                  Compare pricing plans →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} TechWale. Building Business with Technology.</div>
          <div className="flex items-center gap-6">
            <Link to="/legal/privacy-policy" className="hover:text-slate-900 transition-colors">
              Privacy
            </Link>
            <Link to="/legal/terms-of-service" className="hover:text-slate-900 transition-colors">
              Terms
            </Link>
            <Link to="/contact" className="hover:text-slate-900 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
