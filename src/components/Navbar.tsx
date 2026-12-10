import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { ProductIcon } from "@/components/ProductIcon";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { appLogins, loginHost } from "@/data/appLogins";


const navLinks = [
  { name: "Pricing", path: "/pricing" },
  { name: "Free Tools", path: "/tools" },
  { name: "Guides", path: "/guides" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const waLink = `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
  "Hi TechWale team! I want to explore your software platforms for my business."
)}`;

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname } = useLocation();

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
      closeTimerRef.current = null;
    }, 200);
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setLoginOpen(false);
  }, [pathname]);

  const linkCls = (active: boolean) =>
    `text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
      active ? "text-ink bg-haldi" : "text-slate-700 hover:text-slate-900 hover:bg-black/[0.04]"
    }`;

  const platformsActive = pathname === "/services" || pathname.startsWith("/services/");

  return (
    <header
      className={`sticky top-0 z-50 w-full py-2 transition-colors duration-200 ${
        isScrolled || mobileOpen ? "bg-paper/95 backdrop-blur-xl shadow-[0_1px_0_rgba(23,19,15,0.10)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0 py-1" aria-label="TechWale Home">
          <img src="/brand/techwale-logo.webp" width={239} height={88} alt="TechWale — Building Business with Technology" className="h-9 sm:h-11 w-auto object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 whitespace-nowrap">
          <div
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
            onKeyDown={(e) => e.key === "Escape" && setDropdownOpen(false)}
          >
            <button
              type="button"
              // keyboard toggles; a mouse click keeps the hover-opened panel open
              onClick={(e) => setDropdownOpen((o) => (e.detail === 0 ? !o : true))}
              aria-expanded={dropdownOpen}
              className={`${linkCls(platformsActive || dropdownOpen)} inline-flex items-center gap-2 cursor-pointer`}
            >
              Platforms
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* full-width panel under the header; pt-3 keeps hover alive across the gap */}
            {dropdownOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                className="absolute left-1/2 -translate-x-1/2 top-full w-[min(880px,calc(100vw-2rem))] pt-2 -mt-2"
              >
                <div className="rounded-xl bg-white shadow-[0_30px_70px_-20px_rgba(15,23,42,0.25)] ring-1 ring-black/5 overflow-hidden whitespace-normal">
                  <div className="grid grid-cols-2 gap-1 p-3">
                    {servicesData.map((s) => (
                      <Link key={s.id} to={`/services/${s.id}`} className="flex items-start gap-4 rounded-lg p-3 hover:bg-paper-2 transition-colors">
                        <ProductIcon id={s.id} />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-slate-900">{s.shortName}</span>
                          <span className="block text-[13px] leading-snug text-slate-500">{(plainCopy[s.id] ?? defaultCopy).short}</span>
                        </span>
                      </Link>
                    ))}
                    <Link to="/pricing" className="flex flex-col justify-center rounded-lg p-4 bg-haldi/60 hover:bg-haldi transition-colors">
                      <span className="text-sm font-semibold text-slate-900">See all prices</span>
                      <span className="text-[13px] text-slate-600">Every plan for every platform, on one page.</span>
                    </Link>
                  </div>
                  <div className="flex items-center justify-between bg-paper px-6 py-3 text-sm">
                    <span className="text-slate-500">Clear plans. No setup fee on most platforms.</span>
                    <Link to="/services" className="btn-arrow inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-leaf">
                      Compare all platforms <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((l) => (
            <Link key={l.path} to={l.path} className={linkCls(pathname === l.path)}>
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap ml-auto lg:ml-0">
          {/* Log in: pick your app, opens its own domain */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setLoginOpen(true)}
            onMouseLeave={() => setLoginOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setLoginOpen(false)}
          >
            <button
              type="button"
              aria-expanded={loginOpen}
              aria-haspopup="true"
              onClick={(e) => setLoginOpen((o) => (e.detail === 0 ? !o : true))}
              className={`${linkCls(loginOpen)} inline-flex items-center gap-1.5 cursor-pointer`}
            >
              Log in <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${loginOpen ? "rotate-180" : ""}`} />
            </button>
            {loginOpen && (
              <div className="absolute right-0 top-full pt-2 w-[340px] whitespace-normal">
                <div className="rounded-xl bg-white shadow-[0_30px_70px_-20px_rgba(23,19,15,0.3)] ring-1 ring-black/5 overflow-hidden">
                  <p className="px-5 pt-4 pb-2 text-sm text-slate-500">Log in to your app</p>
                  <ul className="px-2 pb-2">
                    {appLogins.map((a) => (
                      <li key={a.id}>
                        <a href={a.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-paper transition-colors">
                          <ProductIcon id={a.id} />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-ink">{a.name}</span>
                            <span className="block text-xs text-slate-500 font-mono truncate">{loginHost(a.url)}</span>
                          </span>
                          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-leaf" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-leaf hover:bg-[#095c42] text-white text-sm font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden w-10 h-10 rounded-lg ring-1 ring-black/10 flex items-center justify-center text-slate-800"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-paper px-4 sm:px-8 pt-4 pb-8 max-h-[85vh] overflow-y-auto">
          <p className="text-sm font-semibold text-slate-400">Platforms</p>
          <div className="mt-2">
            {servicesData.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="flex items-center gap-3 py-2">
                <ProductIcon id={s.id} />
                <span className="text-[15px] font-semibold text-slate-900">{s.shortName}</span>
              </Link>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-black/5">
            {[{ name: "All platforms", path: "/services" }, ...navLinks].map((l) => (
              <Link key={l.path} to={l.path} className="block py-2 text-base font-semibold text-slate-800">
                {l.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <a href={waLink} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-3 rounded-lg bg-leaf text-white text-sm font-semibold">
              <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-400">Log in to your app</p>
          <ul className="mt-2">
            {appLogins.map((a) => (
              <li key={a.id}>
                <a href={a.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 py-2">
                  <ProductIcon id={a.id} />
                  <span className="flex-1">
                    <span className="block text-[15px] font-semibold text-ink">{a.name}</span>
                    <span className="block text-xs font-mono text-slate-500">{loginHost(a.url)}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
