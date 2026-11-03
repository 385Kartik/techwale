import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { companyContact } from "@/data/company";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 pt-16 pb-12 text-slate-400">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-14 border-b border-slate-800">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-block group" aria-label="TechWale Home">
              <img
                src="/brand/logo-dark.png"
                alt="TechWale — Building Business with Technology"
                className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              We engineer enterprise business software, multi-tenant WhatsApp team inboxes, autonomous vendor automation bots, and sub-second e-commerce portals. Built for modern high-velocity businesses.
            </p>

            <div className="pt-2 space-y-1.5 text-xs text-slate-400 font-mono">
              <div>📍 {companyContact.location}</div>
              <div>
                ✉️ <a href={`mailto:${companyContact.email}`} className="text-slate-200 hover:text-orange-400 transition-colors">
                  {companyContact.email}
                </a>
              </div>
              <div>
                📞 <a href={`tel:${companyContact.phonePrimary.replace(/\s+/g, '')}`} className="text-slate-200 hover:text-orange-400 transition-colors">
                  {companyContact.phonePrimary}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <a
                href={companyContact.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-mono shadow-xs transition-colors flex items-center gap-1.5 font-semibold"
              >
                <span>WhatsApp Official Support</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Solutions & Platforms */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-widest text-slate-200 font-bold">
              Platforms & Engines
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/waveconnect" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>WaveConnect (Team Inbox)</span>
                  <span className="text-[9px] font-mono bg-emerald-900/60 text-emerald-400 px-1 rounded border border-emerald-700/60">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/services/teamwa" className="text-slate-400 hover:text-orange-400 transition-colors">
                  TeamWA (Employee WhatsApp & Call Monitor)
                </Link>
              </li>
              <li>
                <Link to="/services/vendorflow" className="text-slate-400 hover:text-orange-400 transition-colors">
                  VendorFlow Gateway Bot
                </Link>
              </li>
              <li>
                <Link to="/services/crm-erp" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Numberwale ERP & Admin CRM
                </Link>
              </li>
              <li>
                <Link to="/services/storefront" className="text-slate-400 hover:text-orange-400 transition-colors">
                  React Web & E-Commerce
                </Link>
              </li>
              <li>
                <Link to="/services/ai-customer-bot" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Customer AI WhatsApp Bot
                </Link>
              </li>
              <li>
                <Link to="/services/browser-extension" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Multi-Store Chrome Scraper
                </Link>
              </li>
            </ul>
          </div>

          {/* Live Portals & External Access */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-widest text-slate-200 font-bold">
              Live Consoles & Docs
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://chat.wavesandwires.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>WaveConnect Console</span>
                  <ExternalLink className="w-3 h-3 text-orange-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://chat.wavesandwires.in/super_admin"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Super Admin Portal</span>
                  <ExternalLink className="w-3 h-3 text-orange-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://chat.wavesandwires.in/team-chat/docs.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>API & Webhook Docs</span>
                  <ExternalLink className="w-3 h-3 text-orange-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://numberwale.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Numberwale.com Live</span>
                  <ExternalLink className="w-3 h-3 text-orange-400" />
                </a>
              </li>
              <li className="pt-2">
                <Link to="/pricing" className="text-orange-400 font-bold hover:underline">
                  Compare All Pricing Plans →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} TechWale. Building Business with Technology.
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <Link to="/legal/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Engineers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
