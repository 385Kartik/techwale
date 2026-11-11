import React, { useState, useEffect } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import {
  Link,
  useLocation,
} from "react-router-dom";
import {
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  Workflow,
  Database,
  Globe,
  Bot,
  Zap,
  ArrowRight,
  Layers,
} from "lucide-react";
import {
  servicesData,
} from "@/data/services";
import {
  companyContact,
} from "@/data/company";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "waveconnect":
        return <img src="/brand/waveconnect-logo.png" alt="WaveConnect" className="w-full h-full object-contain" />;
      case "teamwa":
        return <img src="/brand/teamwa-logo.png" alt="TeamWA" className="w-full h-full object-contain" />;
      case "vendorflow":
        return <Workflow className="w-4 h-4 text-amber-600" />;
      case "crm-erp":
        return <Database className="w-4 h-4 text-blue-600" />;
      case "storefront":
        return <Globe className="w-4 h-4 text-indigo-600" />;
      case "ai-customer-bot":
        return <Bot className="w-4 h-4 text-purple-600" />;
      case "browser-extension":
        return <Zap className="w-4 h-4 text-slate-700" />;
      default:
        return <Zap className="w-4 h-4 text-orange-600" />;
    }
  };

  const getServiceBadgeStyle = (id: string) => {
    switch (id) {
      case "waveconnect":
        return "bg-white border-orange-200/90 shadow-2xs group-hover:border-orange-400 p-0.5";
      case "teamwa":
        return "bg-white border-orange-200/90 shadow-2xs group-hover:border-orange-400 p-0.5";
      case "vendorflow":
        return "bg-amber-50 text-amber-800 border-amber-200/80 group-hover:bg-amber-100/70";
      case "crm-erp":
        return "bg-blue-50 text-blue-700 border-blue-200/80 group-hover:bg-blue-100/70";
      case "storefront":
        return "bg-indigo-50 text-indigo-700 border-indigo-200/80 group-hover:bg-indigo-100/70";
      case "ai-customer-bot":
        return "bg-purple-50 text-purple-700 border-purple-200/80 group-hover:bg-purple-100/70";
      case "browser-extension":
        return "bg-slate-100 text-slate-700 border-slate-200 group-hover:bg-slate-200/80";
      default:
        return "bg-orange-50 text-orange-700 border-orange-200/80 group-hover:bg-orange-100/70";
    }
  };

  const getServiceSubtitle = (id: string) => {
    switch (id) {
      case "waveconnect":
        return "Shared WhatsApp team inbox";
      case "teamwa":
        return "Live sales phone & call audits";
      case "vendorflow":
        return "Vendor stock uploads via WhatsApp";
      case "crm-erp":
        return "GST tax invoices & lead pipelines";
      case "storefront":
        return "Sub-second customer e-commerce";
      case "ai-customer-bot":
        return "24/7 conversational sales bot";
      case "browser-extension":
        return "Live competitor pricing scraper";
      default:
        return "Sovereign business software";
    }
  };

  const navLinks = [
    { name: "All-in-One Packs", path: "/pricing" },
    { name: "Tech Stack", path: "/integrations" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  const onDark = false;
  const linkCls = (active: boolean) =>
    active
      ? onDark
        ? "text-white bg-white/10"
        : "text-orange-700 bg-orange-50"
      : onDark
      ? "text-white/70 hover:text-white hover:bg-white/10"
      : "text-slate-600 hover:text-slate-900 hover:bg-stone-100";

  const isServicesActive =
    location.pathname === "/services" || location.pathname.startsWith("/services/");

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        isScrolled || mobileMenuOpen
          ? "bg-white/90 backdrop-blur-xl border-b border-stone-200/80 shadow-[0_1px_0_rgba(15,23,42,0.02)] py-2.5"
          : "bg-transparent border-b border-transparent py-4"
      }`}
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center group shrink-0 py-1" aria-label="TechWale Home">
            <img
              src={onDark ? "/brand/logo-dark.png" : "/brand/logo.png"}
              alt="TechWale — Building Business with Technology"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 whitespace-nowrap">
            {/* Platforms Mega Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer px-3 py-2 rounded-lg ${linkCls(isServicesActive)}`}
              >
                <span>Platforms & Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-orange-600" : "text-slate-400"
                  }`}
                />
              </button>

              {/* Clean Mega Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full -left-16 w-[660px] bg-white/98 backdrop-blur-2xl rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] border border-slate-200/90 p-5 animate-in fade-in-50 zoom-in-95 duration-150 z-50">
                  {/* Subtle Top Accent Highlight Hairline */}
                  <div className="absolute -top-px inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

                  {/* Header */}
                  <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider">
                        7 Sovereign Business Platforms
                      </span>
                    </div>
                    <Link
                      to="/services"
                      className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 transition-colors"
                    >
                      <span>View Complete Catalog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Balanced 8-Card Grid (4 Rows x 2 Columns) - Zero Asymmetrical Gap */}
                  <div className="grid grid-cols-2 gap-2">
                    {servicesData.map((s) => (
                      <Link
                        key={s.id}
                        to={`/services/${s.id}`}
                        className="p-2.5 rounded-xl hover:bg-slate-50/90 border border-transparent hover:border-slate-200/80 transition-all group flex items-start gap-3"
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border shadow-2xs group-hover:scale-105 transition-transform overflow-hidden ${getServiceBadgeStyle(
                            s.id
                          )}`}
                        >
                          {getServiceIcon(s.id)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors truncate">
                              {s.shortName}
                            </span>
                            <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-slate-800 transition-colors shrink-0">
                              {s.plans[0]?.monthlyFee.split(" ")[0]}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 truncate mt-0.5 font-normal">
                            {getServiceSubtitle(s.id)}
                          </p>
                        </div>
                      </Link>
                    ))}

                    {/* 8th Balanced Slot: All-in-One Turnkey Bundles Showcase */}
                    <Link
                      to="/pricing"
                      className="p-2.5 rounded-xl bg-gradient-to-br from-orange-50/90 via-amber-50/60 to-orange-50/40 hover:from-orange-100 hover:to-amber-100/90 border border-orange-200/80 transition-all group flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs group-hover:scale-105 transition-transform">
                        <Layers className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm font-bold text-orange-950 group-hover:text-orange-700 transition-colors">
                            All-in-One Packs
                          </span>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-orange-700 bg-white/95 px-1.5 py-0.5 rounded border border-orange-200">
                            Save 25%
                          </span>
                        </div>
                        <p className="text-xs text-orange-900/80 truncate mt-0.5 font-medium">
                          Pre-integrated turnkey suites
                        </p>
                      </div>
                    </Link>
                  </div>

                  {/* Sleek Integrated Footer */}
                  <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between px-1 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-slate-600 font-medium">
                        Flat license · Zero per-user recurring fees
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                        "Hi Numberwale Tech! I want to schedule a live demo walkthrough of your platforms."
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 transition-colors"
                    >
                      <span>Talk to Engineers ›</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Other Nav Items */}
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors px-3 py-2 rounded-lg ${linkCls(isActive)}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap">
            <a
              href="https://chat.wavesandwires.in"
              target="_blank"
              rel="noreferrer"
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-colors ${linkCls(false)}`}
            >
              <span>Live Console</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>

            <a
              href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                "Hi Numberwale Tech team! I want to explore your software platforms for my business."
              )}`}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors ${onDark ? "bg-white text-slate-900 hover:bg-orange-400" : "bg-slate-900 text-white hover:bg-orange-600"}`}
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${onDark ? "border-white/20 text-white hover:bg-white/10" : "border-slate-200 text-slate-800 hover:bg-slate-100"}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-5 py-6 space-y-5 animate-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto">
          {/* Services Section */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.14em] block">
              Platforms & Services
            </span>
            <div className="grid grid-cols-1">
              {servicesData.map((s) => (
                <Link
                  key={s.id}
                  to={`/services/${s.id}`}
                  className="py-2.5 px-1 border-b border-stone-100 flex items-center justify-between text-slate-900 hover:text-orange-600"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border overflow-hidden ${getServiceBadgeStyle(s.id)}`}>
                      {getServiceIcon(s.id)}
                    </div>
                    <span className="text-sm font-bold">{s.shortName}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-600">
                    {s.plans[0]?.monthlyFee.split(" ")[0]}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Regular Links */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-base font-semibold text-slate-800 hover:text-orange-600 py-1.5"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Actions */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-full bg-slate-900 text-white font-semibold text-sm text-center block"
            >
              Contact on WhatsApp
            </a>
            <a
              href="https://chat.wavesandwires.in"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-full border border-stone-300 text-slate-800 font-semibold text-sm text-center flex items-center justify-center gap-1.5"
            >
              <span>Launch Live Console</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
