import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { servicesData } from "@/data/services";
import { bundledPackages } from "@/data/pricing";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Check,
  Server,
  Phone,
  Layers,
  Users,
  Workflow,
  Database,
  Globe,
  Bot,
  Zap,
} from "lucide-react";

interface ServiceMeta {
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  tagline: string;
  keyChips: string[];
  urlPath: string;
  categoryGroup: "whatsapp" | "operations" | "tools";
  engineNumber: string;
  glowColor: string;
  checkColor: string;
  headlineMain: string;
  headlineSub: string;
  solvesText: string;
  detailedDesc: string;
  specsList: Array<{ title: string; desc: string }>;
  pricingLabel: string;
  image: string;
  previewMetric: string;
  metricPillStyle: string;
  activeClass: string;
  hoverBorder: string;
  isBundle?: boolean;
}

const serviceCatalogMeta: Record<string, ServiceMeta> = {
  waveconnect: {
    icon: MessageSquare,
    accentColor: "bg-emerald-500 text-white shadow-emerald-500/25",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    badgeBorder: "border-emerald-200",
    tagline: "One WhatsApp number handled by your entire sales & support team with zero per-user seat taxes.",
    keyChips: ["Multi-Agent Inbox", "Official Meta Cloud API"],
    urlPath: "app.techwale.in/waveconnect",
    categoryGroup: "whatsapp",
    engineNumber: "ENGINE 01 // WHATSAPP",
    glowColor: "bg-emerald-500",
    checkColor: "text-emerald-400",
    headlineMain: "50+ team members on one WhatsApp number.",
    headlineSub: "Zero recurring per-user seat taxes.",
    solvesText: "5+ staff sharing 1 physical phone = Missed customer leads & duplicate conflicting replies.",
    detailedDesc: "Connect your official Meta WhatsApp Business API to a high-concurrency shared web console. Multiple staff members reply simultaneously from separate computers with zero device bottlenecks.",
    specsList: [
      { title: "Smart Department Routing", desc: "Auto-assign incoming chats to sales, verification, or accounts teams based on tags." },
      { title: "Collision Detection", desc: "Visual indicators show when another colleague is viewing or typing to prevent double responses." },
      { title: "Sub-50ms CRM Webhooks", desc: "Real-time lead synchronization directly into your private database with zero delay." }
    ],
    pricingLabel: "Starts ₹699/mo · Flat rate",
    image: "/showcase/waveconnect-team-inbox.jpg",
    previewMetric: "● 170K+ Msgs/Day",
    metricPillStyle: "bg-emerald-950/80 text-emerald-400 border border-emerald-800",
    activeClass: "bg-emerald-600 shadow-emerald-500/30",
    hoverBorder: "hover:border-emerald-500 hover:ring-2 hover:ring-emerald-400/30",
  },
  teamwa: {
    icon: Users,
    accentColor: "bg-orange-500 text-white shadow-orange-500/25",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
    badgeBorder: "border-orange-200",
    tagline: "Centralized live chat stream and call audit console across all employee phones in one web screen.",
    keyChips: ["Office Phones Tracked", "Anti-Leak Audit Ticker"],
    urlPath: "app.techwale.in/teamwa",
    categoryGroup: "whatsapp",
    engineNumber: "ENGINE 02 // OVERSIGHT",
    glowColor: "bg-orange-500",
    checkColor: "text-orange-400",
    headlineMain: "Track every employee sales chat in real-time.",
    headlineSub: "Zero private phone leaks.",
    solvesText: "Sales reps deleting client chats, hiding pricing discounts, or taking deals offline.",
    detailedDesc: "Centralized live monitoring console for business owners. Staff connect their office phones via a 10-second QR scan link, streaming every inbound and outbound message into your management hub.",
    specsList: [
      { title: "Multi-Session Live Ticker", desc: "WebSocket feed streaming all chats across all company phones in real time." },
      { title: "10-Second QR Onboarding", desc: "Shareable employee scan link with auto-reconnecting session keeper." },
      { title: "Anti-Leak Archival", desc: "Deleted messages and sent proposals permanently saved to private database." }
    ],
    pricingLabel: "Starts ₹799/mo · Track phones",
    image: "/showcase/teamwa-panel.png",
    previewMetric: "● 12,552 Messages Live",
    metricPillStyle: "bg-orange-950/80 text-orange-400 border border-orange-800",
    activeClass: "bg-orange-600 shadow-orange-500/30",
    hoverBorder: "hover:border-orange-500 hover:ring-2 hover:ring-orange-400/30",
  },
  vendorflow: {
    icon: Workflow,
    accentColor: "bg-amber-500 text-white shadow-amber-500/25",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    badgeBorder: "border-amber-200",
    tagline: "Vendors upload stock & mark sold directly via WhatsApp chat or Excel without manual entry.",
    keyChips: ["WhatsApp Stock Sync", "Auto Excel & PDF Ledger"],
    urlPath: "app.techwale.in/vendorflow",
    categoryGroup: "operations",
    engineNumber: "ENGINE 03 // SUPPLY CHAIN",
    glowColor: "bg-amber-500",
    checkColor: "text-amber-400",
    headlineMain: "Vendors upload stock & mark sold on WhatsApp.",
    headlineSub: "Zero manual data entry.",
    solvesText: "200+ vendor WhatsApp groups spamming stock lists that require 3 full-time data entry clerks.",
    detailedDesc: "The neural supply chain engine powering Numberwale. Vendors text numbers, discounts, and port types or drop Excel sheets into their groups; VendorFlow standardizes and updates your database instantly.",
    specsList: [
      { title: "Natural Language & Excel Parsing", desc: "High-speed regex + Groq AI fallback parses messy supplier texts and files." },
      { title: "Instant 'Mark Sold'", desc: "Texting 'Sold 98200XXXXX' locks the item across all portals in 0ms." },
      { title: "Automated PDF Ledger", desc: "Suppliers get instant balance sheets and account statements on WhatsApp." }
    ],
    pricingLabel: "Starts ₹1,499/mo · Automated",
    image: "/showcase/vendorflow-command-hub.jpg",
    previewMetric: "● 108 Groups Active",
    metricPillStyle: "bg-amber-950/80 text-amber-400 border border-amber-800",
    activeClass: "bg-amber-600 shadow-amber-500/30",
    hoverBorder: "hover:border-amber-500 hover:ring-2 hover:ring-amber-400/30",
  },
  "crm-erp": {
    icon: Database,
    accentColor: "bg-blue-600 text-white shadow-blue-500/25",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    badgeBorder: "border-blue-200",
    tagline: "Custom management dashboards with sequential GST invoicing, TDS calculation, and lead pipeline.",
    keyChips: ["Sequential GST Invoices", "TDS & Commission Engine"],
    urlPath: "app.techwale.in/admin-erp",
    categoryGroup: "operations",
    engineNumber: "ENGINE 04 // OPERATIONS",
    glowColor: "bg-blue-600",
    checkColor: "text-blue-400",
    headlineMain: "From lead capture to GST invoicing.",
    headlineSub: "Without accounting mistakes or revenue leaks.",
    solvesText: "Disconnected spreadsheets, manual TDS calculation errors, and messy invoice sequences.",
    detailedDesc: "Custom operations command center. Manage leads from WhatsApp, track sales pipelines, issue sequential GST tax invoices with TDS withholding, and generate automated vendor payout settlements.",
    specsList: [
      { title: "Sequential GST Invoicing", desc: "Automated TDS withholding, credit note adjustments, and PDF generation." },
      { title: "Lead Pipeline & Cart Conversion", desc: "Auto-converts abandoned inquiries into prioritized sales tasks." },
      { title: "Role-Based RBAC", desc: "Restrict financial ledgers to management while giving sales reps lead access." }
    ],
    pricingLabel: "Starts ₹799/mo (WW) / ₹2,999/mo (ERP)",
    image: "/showcase/crm-admin-command-center.jpg",
    previewMetric: "● 2.4M Rows Ready",
    metricPillStyle: "bg-blue-950/80 text-blue-400 border border-blue-800",
    activeClass: "bg-blue-600 shadow-blue-500/30",
    hoverBorder: "hover:border-blue-500 hover:ring-2 hover:ring-blue-400/30",
  },
  storefront: {
    icon: Globe,
    accentColor: "bg-indigo-600 text-white shadow-indigo-500/25",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-700",
    badgeBorder: "border-indigo-200",
    tagline: "Sub-second React customer portal with real-time inventory search, dynamic cart & instant checkout.",
    keyChips: ["Sub-50ms React Search", "Razorpay & PhonePe Ready"],
    urlPath: "app.techwale.in/storefront",
    categoryGroup: "tools",
    engineNumber: "ENGINE 05 // DIGITAL STORE",
    glowColor: "bg-indigo-600",
    checkColor: "text-indigo-400",
    headlineMain: "Sub-second React customer portal.",
    headlineSub: "Instant live search & checkout.",
    solvesText: "Slow WordPress/Shopify sites crashing or lagging with 10,000+ catalog inventory items.",
    detailedDesc: "Built with the modern architecture behind Numberwale.com. Delivers sub-50ms live catalog search, dynamic filters, responsive cart, Razorpay & PhonePe gateways, and automated WhatsApp order alerts.",
    specsList: [
      { title: "Sub-50ms Catalog Search", desc: "Instant client-side indexing across tens of thousands of items with zero lag." },
      { title: "Dual Gateway Integration", desc: "Native Razorpay & PhonePe UPI/card payment checkout with instant verification." },
      { title: "Automated WhatsApp Receipts", desc: "Instant order confirmation and delivery status sent to customer on WhatsApp." }
    ],
    pricingLabel: "Starts ₹2,999/yr · Edge Hosted",
    image: "/showcase/websites-ecommerce-storefront.png",
    previewMetric: "● < 50ms Search Latency",
    metricPillStyle: "bg-indigo-950/80 text-indigo-400 border border-indigo-800",
    activeClass: "bg-indigo-600 shadow-indigo-500/30",
    hoverBorder: "hover:border-indigo-500 hover:ring-2 hover:ring-indigo-400/30",
  },
  "ai-customer-bot": {
    icon: Bot,
    accentColor: "bg-purple-600 text-white shadow-purple-500/25",
    badgeBg: "bg-purple-50",
    badgeText: "text-purple-700",
    badgeBorder: "border-purple-200",
    tagline: "24/7 conversational sales bot answering FAQs, recommending products & booking qualified leads.",
    keyChips: ["24/7 Hinglish AI Agent", "Auto CRM Lead Push"],
    urlPath: "app.techwale.in/sales-bot",
    categoryGroup: "tools",
    engineNumber: "ENGINE 06 // AI SALES",
    glowColor: "bg-purple-600",
    checkColor: "text-purple-400",
    headlineMain: "24/7 autonomous sales assistant.",
    headlineSub: "Answers inquiries & qualifies hot leads.",
    solvesText: "Late-night customer inquiries going cold and lost due to unavailable human sales staff.",
    detailedDesc: "Autonomous AI agent operating 24/7 on your business WhatsApp number. Trained on your exact product pricing, catalog details, and objection playbooks, it deflects repetitive FAQs and routes hot leads to your sales reps.",
    specsList: [
      { title: "24/7 Instant Responses", desc: "Responds in under 2 seconds even at 3:00 AM in natural Hindi, Hinglish & English." },
      { title: "Catalog Intelligence", desc: "Searches your live database to recommend relevant products with exact prices." },
      { title: "Seamless Human Handoff", desc: "Escalates complex deals to your live sales agents with complete conversation history." }
    ],
    pricingLabel: "Starts ₹799/mo (Menu) / ₹1,499/mo (AI)",
    image: "/showcase/whatsapp-vendor-bot.jpg",
    previewMetric: "● 24/7 Autonomous Bot",
    metricPillStyle: "bg-purple-950/80 text-purple-400 border border-purple-800",
    activeClass: "bg-purple-600 shadow-purple-500/30",
    hoverBorder: "hover:border-purple-500 hover:ring-2 hover:ring-purple-400/30",
  },
  "browser-extension": {
    icon: Zap,
    accentColor: "bg-cyan-600 text-white shadow-cyan-500/25",
    badgeBg: "bg-cyan-50",
    badgeText: "text-cyan-700",
    badgeBorder: "border-cyan-200",
    tagline: "Live price comparison scraper across Amazon, Flipkart & Croma with automated form filling.",
    keyChips: ["Multi-Store Scraper", "Manifest V3 Compliant"],
    urlPath: "app.techwale.in/scraper-ext",
    categoryGroup: "tools",
    engineNumber: "ENGINE 07 // AUTOMATION",
    glowColor: "bg-cyan-600",
    checkColor: "text-cyan-400",
    headlineMain: "Live multi-store price scraper.",
    headlineSub: "Across Amazon, Flipkart & Croma.",
    solvesText: "Repetitive copy-pasting and manual competitor price lookups consuming 4+ hours daily.",
    detailedDesc: "Custom Google Chrome extensions built on modern Manifest V3 architecture. Extracts competitor prices in real time, automates repetitive CRM data entry, and integrates sovereign dealer portals directly inside your browser.",
    specsList: [
      { title: "Multi-Marketplace Scraper", desc: "Automatically detects and compares prices on Amazon, Flipkart, Croma in real time." },
      { title: "Manifest V3 Compliance", desc: "Modern, battery-friendly service worker architecture approved for Chrome Web Store." },
      { title: "1-Click CRM Sync", desc: "Pull product titles, live pricing, stock availability, and specs straight into your database." }
    ],
    pricingLabel: "Starts ₹499/mo (Single) / ₹999/mo (Multi)",
    image: "/showcase/browser-extension-price-checker.png",
    previewMetric: "● 3+ Marketplaces Live",
    metricPillStyle: "bg-cyan-950/80 text-cyan-400 border border-cyan-800",
    activeClass: "bg-cyan-600 shadow-cyan-500/30",
    hoverBorder: "hover:border-cyan-500 hover:ring-2 hover:ring-cyan-400/30",
  },
  "turnkey-suite": {
    icon: Layers,
    accentColor: "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25",
    badgeBg: "bg-orange-500/20",
    badgeText: "text-orange-300",
    badgeBorder: "border-orange-500/40",
    tagline: "Combine all 4 flagship engines into one unified sovereign ecosystem with zero integration friction.",
    keyChips: ["4 Flagship Engines Linked", "Single Master DB"],
    urlPath: "app.techwale.in/turnkey-suite",
    categoryGroup: "operations",
    engineNumber: "ALL-IN-ONE // BUNDLED",
    glowColor: "bg-orange-500",
    checkColor: "text-orange-400",
    headlineMain: "All four flagship engines linked.",
    headlineSub: "Zero third-party SaaS tax.",
    solvesText: "4 separate vendors, 4 logins, and messy manual data reconciliation between customer chats and orders.",
    detailedDesc: "Get WaveConnect (shared team inbox), TeamWA (employee oversight), VendorFlow (supplier gateway), and Core CRM (sequential GST invoicing) pre-integrated into a unified sovereign database in 24 hours.",
    specsList: [
      { title: "4 Flagship Engines Pre-Integrated", desc: "No manual API webhook or custom integration setup needed." },
      { title: "Single Sovereign Master Database", desc: "Complete data privacy with zero third-party platform vendor lock-in." },
      { title: "Save 25% Enterprise Discount", desc: "Flat bundled pricing with dedicated DevOps SLA and direct founder WhatsApp support." }
    ],
    pricingLabel: "Save 25% · Turnkey Setup",
    image: "/showcase/crm-admin-command-center.jpg",
    previewMetric: "● 4 Engines In Sync",
    metricPillStyle: "bg-orange-950/80 text-orange-400 border border-orange-800",
    activeClass: "bg-gradient-to-r from-orange-500 to-amber-500 shadow-orange-500/30",
    hoverBorder: "hover:border-orange-500 hover:ring-2 hover:ring-orange-400/30",
    isBundle: true,
  },
};

const allEngineTabs = [
  { id: "waveconnect", shortName: "01 WaveConnect", icon: MessageSquare, activeClass: "bg-emerald-600 shadow-emerald-500/30 text-white" },
  { id: "teamwa", shortName: "02 TeamWA Panel", icon: Users, activeClass: "bg-orange-600 shadow-orange-500/30 text-white" },
  { id: "vendorflow", shortName: "03 VendorFlow", icon: Workflow, activeClass: "bg-amber-600 shadow-amber-500/30 text-white" },
  { id: "crm-erp", shortName: "04 Business CRM", icon: Database, activeClass: "bg-blue-600 shadow-blue-500/30 text-white" },
  { id: "storefront", shortName: "05 Storefront Web", icon: Globe, activeClass: "bg-indigo-600 shadow-indigo-500/30 text-white" },
  { id: "ai-customer-bot", shortName: "06 AI Sales Bot", icon: Bot, activeClass: "bg-purple-600 shadow-purple-500/30 text-white" },
  { id: "browser-extension", shortName: "07 Chrome Ext", icon: Zap, activeClass: "bg-cyan-600 shadow-cyan-500/30 text-white" },
  { id: "turnkey-suite", shortName: "👑 Turnkey Suite", icon: Layers, activeClass: "bg-gradient-to-r from-orange-500 to-amber-500 shadow-orange-500/30 text-white" },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [heroMode, setHeroMode] = useState<"whatsapp" | "erp">("whatsapp");
  const [activeEngineId, setActiveEngineId] = useState<string>("waveconnect");
  const [catalogFilter, setCatalogFilter] = useState<"all" | "whatsapp" | "operations" | "tools">("all");
  const [customPrompt, setCustomPrompt] = useState("");

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const promptText = customPrompt.trim()
      ? `Hi Numberwale Tech team! I'm interested in: "${customPrompt.trim()}". Can you share architecture details and pricing?`
      : heroMode === "whatsapp"
      ? "Hi Numberwale Tech team! I want to deploy a sovereign WhatsApp shared inbox and employee sales monitoring hub for my business."
      : "Hi Numberwale Tech team! I want to discuss custom Business CRM & ERP automation for my operations.";

    window.open(
      `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(promptText)}`,
      "_blank"
    );
  };

  return (
    <div className="w-full bg-white text-slate-900">
      {/* ─── 1. CLEAN HERO SECTION WITH DRIFTING ORANGE FLUID GRADIENT (ZERO SCROLL FIT) ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] min-h-screen flex flex-col justify-center items-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        {/* Animated Moving Fluid Gradient in Orange / Warm Sunset Theme */}
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 sm:space-y-5 max-w-3xl mx-auto flex flex-col items-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Sovereign WhatsApp Engines & Enterprise Business Software</span>
          </div>

          {/* Master Headline - Clean, Bold, Fits Screen */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Scale your business on{" "}
            <span className="inline-block bg-green-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              WhatsApp
            </span>{" "}
            without the chaos
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Deploy shared multi-agent inboxes, live sales call oversight, and vendor stock gateways in under 24 hours. Zero recurring per-user licenses.
          </p>

          {/* Mode Segment Pill Toggle */}
          <div className="pt-1">
            <div className="inline-flex p-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-xs gap-1">
              <button
                type="button"
                onClick={() => setHeroMode("whatsapp")}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  heroMode === "whatsapp"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Engines</span>
              </button>

              <button
                type="button"
                onClick={() => setHeroMode("erp")}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  heroMode === "erp"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-orange-400" />
                <span>Business CRM & ERP</span>
              </button>
            </div>
          </div>

          {/* Interactive Prompt / Query Input Bar */}
          <div className="w-full max-w-xl mx-auto pt-1">
            <form onSubmit={handlePromptSubmit} className="relative group">
              <div className="relative flex items-center bg-white/95 backdrop-blur-xl border border-slate-200 rounded-full p-1.5 pl-5 sm:pl-6 shadow-lg hover:shadow-xl hover:border-orange-300 transition-all focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10">
                <input
                  type="text"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder={
                    heroMode === "whatsapp"
                      ? "e.g. 5-agent shared inbox with WhatsApp call recording..."
                      : "e.g. Multi-vendor stock gateway with automated GST invoices..."
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  title="Send Inquiry"
                  className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white flex items-center justify-center shadow-md shadow-orange-500/25 transition-all hover:scale-105 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>

            {/* Helper Action Link */}
            <div className="pt-2.5 flex items-center justify-center gap-1.5 text-xs text-slate-500 font-medium">
              <span className="text-green-500">↳</span>
              <span>Or chat directly with our engineers on</span>
              <a
                href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Numberwale Tech team! I want to explore live demos for my business."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-slate-900 hover:text-emerald-600 inline-flex items-center gap-1 underline underline-offset-4 decoration-slate-300 hover:decoration-emerald-500 transition-colors"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
              </a>
            </div>
          </div>
        </div>

        {/* ─── Architectural Curved Bottom Border Divider ─── */}
        <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-8 sm:h-12 lg:h-16 block"
            preserveAspectRatio="none"
          >
            {/* Subtle Curved Accent Border Line */}
            <path
              d="M0,25 C480,90 960,90 1440,25"
              stroke="#fb923c"
              strokeWidth="2"
              fill="none"
              className="opacity-75"
            />
            {/* Solid White Fill underneath the curve */}
            <path
              d="M0,25 C480,90 960,90 1440,25 L1440,90 L0,90 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ─── 2. STRIPE-STYLE FLAGSHIP PRODUCT SHOWCASE (ZERO BOXES / PURE MINIMAL ARCHITECTURE) ─── */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 bg-white overflow-hidden">
        {/* Luminous Section Top Accent Border & Radiant Highlight Beam */}
        {/* <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" /> */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-10 bg-gradient-to-b from-orange-500/15 to-transparent blur-xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto space-y-24 sm:space-y-32 relative z-10">

          {/* Section Master Header (Stripe Dual-Tone Style) */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-orange-600">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span>Sovereign Business Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl">
                Powering modern WhatsApp commerce & operations.{" "}
                <span className="text-slate-400 font-semibold">
                  Four battle-tested engines that run your customer sales, vendor stock, and financials on autopilot.
                </span>
              </h2>
            </div>

            {/* 4-Engine Roadmap Bar (Zero Confusion / Instant Mental Clarity) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-2 rounded-2xl bg-slate-50/80 border border-slate-200/80">
              <a
                href="#engine-waveconnect"
                className="p-3 rounded-xl bg-white hover:bg-orange-50/60 border border-slate-200/80 hover:border-orange-300 transition-all flex items-center gap-3 group shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-orange-200/80 group-hover:scale-105 transition-transform overflow-hidden p-0.5 shadow-2xs">
                  <img src="/brand/waveconnect-logo.png" alt="WaveConnect" className="w-full h-full object-contain" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-orange-600 block truncate">
                    WaveConnect
                  </span>
                  <span className="text-[11px] text-slate-500 truncate block">
                    Customer Team Inbox
                  </span>
                </div>
              </a>

              <a
                href="#engine-teamwa"
                className="p-3 rounded-xl bg-white hover:bg-orange-50/60 border border-slate-200/80 hover:border-orange-300 transition-all flex items-center gap-3 group shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-orange-200/80 group-hover:scale-105 transition-transform overflow-hidden p-0.5 shadow-2xs">
                  <img src="/brand/teamwa-logo.png" alt="TeamWA" className="w-full h-full object-contain" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-orange-600 block truncate">
                    TeamWA Panel
                  </span>
                  <span className="text-[11px] text-slate-500 truncate block">
                    Sales Call Oversight
                  </span>
                </div>
              </a>

              <a
                href="#engine-vendorflow"
                className="p-3 rounded-xl bg-white hover:bg-amber-50/60 border border-slate-200/80 hover:border-amber-300 transition-all flex items-center gap-3 group shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-mono font-bold text-xs border border-amber-200/80 group-hover:scale-105 transition-transform">
                  03
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-amber-800 block truncate">
                    VendorFlow
                  </span>
                  <span className="text-[11px] text-slate-500 truncate block">
                    Vendor Stock AI
                  </span>
                </div>
              </a>

              <a
                href="#engine-crm-erp"
                className="p-3 rounded-xl bg-white hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-300 transition-all flex items-center gap-3 group shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-mono font-bold text-xs border border-blue-200/80 group-hover:scale-105 transition-transform">
                  04
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700 block truncate">
                    Core ERP Suite
                  </span>
                  <span className="text-[11px] text-slate-500 truncate block">
                    GST Invoicing & Ledgers
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* ─── PRODUCT 01: WaveConnect ─── */}
          <div id="engine-waveconnect" className="space-y-6 scroll-mt-28">
            {/* Luminous Highlighted Section Border with Emerald Accent Glow */}
            <div className="relative pt-6">
              <div className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-slate-200/60" />
              <div className="absolute top-6 left-0 w-80 h-4 bg-emerald-500/25 blur-md pointer-events-none" />
            </div>

            {/* 2-Column Split: Left Info & Actions, Right Elevated Floating Mockup */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative & Key Features */}
              <div className="lg:col-span-5 space-y-4">
                {/* Engine Badge & Target Audience */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white border border-orange-200/90 shadow-2xs p-0.5 overflow-hidden flex items-center justify-center">
                    <img src="/brand/waveconnect-logo.png" alt="WaveConnect" className="w-full h-full object-contain" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-orange-50 text-orange-800 border border-orange-200 font-mono text-xs font-bold">
                    ENGINE 01 OF 04
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    FOR: Multi-Agent Customer Support & Sales
                  </span>
                </div>

                {/* Problem Solved Highlight Banner */}
                <div className="p-2.5 rounded-xl bg-orange-50/80 border border-orange-200/70 text-xs text-slate-800 flex items-start gap-2 leading-relaxed shadow-2xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold shrink-0 mt-0.5 shadow-2xs">
                    ✓
                  </span>
                  <div>
                    <span className="font-bold text-orange-950">Solves: </span>
                    <span className="text-slate-700">5+ staff sharing 1 phone leads to missed customer leads and duplicate conflicting replies.</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-slate-900 tracking-tight leading-tight">
                  50+ team members on one WhatsApp number.{" "}
                  <span className="text-slate-400 font-semibold">
                    Zero recurring per-user seat taxes.
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Connect your official Meta WhatsApp Business API to a high-concurrency shared web console. Multiple staff members reply simultaneously from separate computers with zero device bottlenecks.
                </p>

                {/* 3 High-Impact Capability Cards */}
                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Smart Department Routing:</strong> Auto-assign incoming chats to sales, verification, or accounts teams based on conversation tags.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Collision Detection:</strong> Visual indicators show when another colleague is viewing or typing to prevent double responses.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Sub-50ms CRM Webhooks:</strong> Real-time lead synchronization directly into your private database with zero delay.
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/waveconnect"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-xs"
                  >
                    <span>Deploy WaveConnect</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    Flat from ₹699/mo
                  </span>
                </div>
              </div>

              {/* Right Column: Elevated 3D Floating Mockup (Fit on screen, lifted from bg) */}
              <div className="lg:col-span-7 relative group">
                {/* Radiant Emerald Ambient Backglow (Lifting the image from background) */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-transparent rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />

                {/* Floating Mockup Card with Deep Elevation Shadow */}
                <div className="relative rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_28px_65px_-12px_rgba(0,0,0,0.24)] hover:-translate-y-1 bg-white overflow-hidden transition-all duration-300">
                  {/* macOS Window Header */}
                  <div className="bg-slate-50/95 backdrop-blur-xs px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono pl-2 truncate font-medium">
                        app.techwale.in / waveconnect / shared-console
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ● 170k+ Messages/Day
                    </span>
                  </div>

                  {/* Crisp Dashboard Screenshot */}
                  <div className="overflow-hidden bg-slate-900/5">
                    <img
                      src="/showcase/waveconnect-team-inbox.jpg"
                      alt="WaveConnect Multi-Agent Team Inbox"
                      className="w-full h-auto max-h-[460px] object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── PRODUCT 02: TeamWA ─── */}
          <div id="engine-teamwa" className="space-y-6 scroll-mt-28">
            {/* Luminous Highlighted Section Border with Orange Accent Glow */}
            <div className="relative pt-6">
              <div className="h-[2px] w-full bg-gradient-to-r from-orange-500 via-amber-400 to-slate-200/60" />
              <div className="absolute top-6 left-0 w-80 h-4 bg-orange-500/25 blur-md pointer-events-none" />
            </div>

            {/* 2-Column Split: Left Info & Actions, Right Elevated Floating Mockup */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative & Key Features */}
              <div className="lg:col-span-5 space-y-4">
                {/* Engine Badge & Target Audience */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white border border-orange-200/90 shadow-2xs p-0.5 overflow-hidden flex items-center justify-center">
                    <img src="/brand/teamwa-logo.png" alt="TeamWA" className="w-full h-full object-contain" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-orange-50 text-orange-800 border border-orange-200 font-mono text-xs font-bold">
                    ENGINE 02 OF 04
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    FOR: Business Owners & Sales Management
                  </span>
                </div>

                {/* Problem Solved Highlight Banner */}
                <div className="p-2.5 rounded-xl bg-orange-50/80 border border-orange-200/70 text-xs text-slate-800 flex items-start gap-2 leading-relaxed shadow-2xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold shrink-0 mt-0.5 shadow-2xs">
                    ✓
                  </span>
                  <div>
                    <span className="font-bold text-orange-950">Solves: </span>
                    <span className="text-slate-700">Sales staff hiding client chats, unrecorded calls, or private UPI lead theft.</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-slate-900 tracking-tight leading-tight">
                  Real-time oversight across every sales phone.{" "}
                  <span className="text-slate-400 font-semibold">
                    Zero leaked client leads or unmonitored calls.
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Every sales executive links their office phone via a dedicated QR session. Leadership gets a live audit stream of customer conversations, deleted messages, and audio call recordings.
                </p>

                {/* 3 High-Impact Capability Cards */}
                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Live Multi-Line Stream:</strong> Monitor conversations across 40+ sales phones concurrently from a single unified screen.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Keyword Alert Engine:</strong> Receive instant notifications on sensitive phrases, competitor names, or personal bank UPIs.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Full Audit History:</strong> Complete message archives with media backups and audio call recording playback.
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/teamwa"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-xs"
                  >
                    <span>Deploy TeamWA</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    Flat from ₹799/mo
                  </span>
                </div>
              </div>

              {/* Right Column: Elevated 3D Floating Mockup (Fit on screen, lifted from bg) */}
              <div className="lg:col-span-7 relative group">
                {/* Radiant Orange Ambient Backglow (Lifting the image from background) */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500/25 via-amber-400/15 to-transparent rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />

                {/* Floating Mockup Card with Deep Elevation Shadow */}
                <div className="relative rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_28px_65px_-12px_rgba(0,0,0,0.24)] hover:-translate-y-1 bg-white overflow-hidden transition-all duration-300">
                  {/* macOS Window Header */}
                  <div className="bg-slate-50/95 backdrop-blur-xs px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono pl-2 truncate font-medium">
                        app.techwale.in / teamwa / call-oversight
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      ● Real-Time Stream
                    </span>
                  </div>

                  {/* Crisp Dashboard Screenshot */}
                  <div className="overflow-hidden bg-slate-900/5">
                    <img
                      src="/showcase/teamwa-panel.png"
                      alt="TeamWA Live Monitoring Panel"
                      className="w-full h-auto max-h-[460px] object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── PRODUCT 03: VendorFlow Gateway ─── */}
          <div id="engine-vendorflow" className="space-y-6 scroll-mt-28">
            {/* Luminous Highlighted Section Border with Amber Accent Glow */}
            <div className="relative pt-6">
              <div className="h-[2px] w-full bg-gradient-to-r from-amber-500 via-orange-400 to-slate-200/60" />
              <div className="absolute top-6 left-0 w-80 h-4 bg-amber-500/25 blur-md pointer-events-none" />
            </div>

            {/* 2-Column Split: Left Info & Actions, Right Elevated Floating Mockup */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative & Key Features */}
              <div className="lg:col-span-5 space-y-4">
                {/* Engine Badge & Target Audience */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200 font-mono text-xs font-bold">
                    ENGINE 03 OF 04
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    FOR: Multi-Vendor Wholesalers & Supply Chains
                  </span>
                </div>

                {/* Problem Solved Highlight Banner */}
                <div className="p-2.5 rounded-xl bg-orange-50/80 border border-orange-200/70 text-xs text-slate-800 flex items-start gap-2 leading-relaxed shadow-2xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold shrink-0 mt-0.5 shadow-2xs">
                    ✓
                  </span>
                  <div>
                    <span className="font-bold text-orange-950">Solves: </span>
                    <span className="text-slate-700">Staff wasting 4+ hours daily manually typing vendor stocks & prices from WhatsApp groups.</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-slate-900 tracking-tight leading-tight">
                  Vendors upload stock & rates directly via WhatsApp.{" "}
                  <span className="text-slate-400 font-semibold">
                    AI neural parsers update inventory in under 2 seconds.
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  The engine that powers Numberwale’s multi-vendor supply chain. Vendors simply text numbers, discounts, and port types into their WhatsApp group. The AI parser extracts inventory instantly into your database.
                </p>

                {/* 3 High-Impact Capability Cards */}
                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">AI Neural Chat Parser:</strong> Ingests unstructured text messages, Excel sheets, and photos with automated pattern recognition.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Instant Sold Triggers:</strong> Vendors text "98200 98200 SOLD" and the number is deactivated from your storefront and CRM in under 2s.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Automated Statements & Ledgers:</strong> Auto-generates vendor settlement reports and payment balance slips in PDF format.
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/vendorflow"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-xs"
                  >
                    <span>Deploy VendorFlow</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    Flat from ₹1,499/mo
                  </span>
                </div>
              </div>

              {/* Right Column: Elevated 3D Floating Mockup (Fit on screen, lifted from bg) */}
              <div className="lg:col-span-7 relative group">
                {/* Radiant Amber Ambient Backglow (Lifting the image from background) */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/25 via-yellow-400/15 to-transparent rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />

                {/* Floating Mockup Card with Deep Elevation Shadow */}
                <div className="relative rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_28px_65px_-12px_rgba(0,0,0,0.24)] hover:-translate-y-1 bg-white overflow-hidden transition-all duration-300">
                  {/* macOS Window Header */}
                  <div className="bg-slate-50/95 backdrop-blur-xs px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono pl-2 truncate font-medium">
                        app.techwale.in / vendorflow / stock-gateway
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      ● Sub-2s Ingestion
                    </span>
                  </div>

                  {/* Crisp Dashboard Screenshot */}
                  <div className="overflow-hidden bg-slate-900/5">
                    <img
                      src="/showcase/vendorflow-command-hub.jpg"
                      alt="VendorFlow Command Hub"
                      className="w-full h-auto max-h-[460px] object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── PRODUCT 04: Core CRM & Enterprise ERP ─── */}
          <div id="engine-crm-erp" className="space-y-6 scroll-mt-28">
            {/* Luminous Highlighted Section Border with Blue Accent Glow */}
            <div className="relative pt-6">
              <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-indigo-400 to-slate-200/60" />
              <div className="absolute top-6 left-0 w-80 h-4 bg-blue-500/25 blur-md pointer-events-none" />
            </div>

            {/* 2-Column Split: Left Info & Actions, Right Elevated Floating Mockup */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative & Key Features */}
              <div className="lg:col-span-5 space-y-4">
                {/* Engine Badge & Target Audience */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-mono text-xs font-bold">
                    ENGINE 04 OF 04
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    FOR: Operations, Accounts & Billing Leadership
                  </span>
                </div>

                {/* Problem Solved Highlight Banner */}
                <div className="p-2.5 rounded-xl bg-orange-50/80 border border-orange-200/70 text-xs text-slate-800 flex items-start gap-2 leading-relaxed shadow-2xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold shrink-0 mt-0.5 shadow-2xs">
                    ✓
                  </span>
                  <div>
                    <span className="font-bold text-orange-950">Solves: </span>
                    <span className="text-slate-700">Excel billing mistakes, GST tax mismatches, and abandoned cart revenue leaks.</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-slate-900 tracking-tight leading-tight">
                  From lead capture to GST invoicing.{" "}
                  <span className="text-slate-400 font-semibold">
                    Without manual accounting mistakes or revenue leaks.
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Tailor-made management dashboards engineered for commercial operations. Manage carts, orders, UPC porting stages, vendor payments, and sequential tax invoices from one command hub.
                </p>

                {/* 3 High-Impact Capability Cards */}
                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Sequential GST Invoicing:</strong> Automated TDS withholding, credit note adjustments, and compliant PDF tax generation.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Lead Pipeline & Cart Conversion:</strong> Auto-converts abandoned carts and incoming inquiries into prioritized sales tasks.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900">Granular Role-Based Access:</strong> Keep financial ledgers restricted while giving sales operators access only to assigned leads.
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services/crm-erp"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-xs"
                  >
                    <span>Deploy ERP Suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    Flat from ₹799/mo
                  </span>
                </div>
              </div>

              {/* Right Column: Elevated 3D Floating Mockup (Fit on screen, lifted from bg) */}
              <div className="lg:col-span-7 relative group">
                {/* Radiant Blue Ambient Backglow (Lifting the image from background) */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-transparent rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />

                {/* Floating Mockup Card with Deep Elevation Shadow */}
                <div className="relative rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_28px_65px_-12px_rgba(0,0,0,0.24)] hover:-translate-y-1 bg-white overflow-hidden transition-all duration-300">
                  {/* macOS Window Header */}
                  <div className="bg-slate-50/95 backdrop-blur-xs px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono pl-2 truncate font-medium">
                        app.techwale.in / crm / admin-command
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      ● 2.4M Rows Ready
                    </span>
                  </div>

                  {/* Crisp Dashboard Screenshot */}
                  <div className="overflow-hidden bg-slate-900/5">
                    <img
                      src="/showcase/crm-admin-command-center.jpg"
                      alt="Enterprise Admin & CRM Command Center"
                      className="w-full h-auto max-h-[460px] object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 4. COMPLETE 7 PLATFORMS CATALOG (ACETERNITY THREE-COLUMN BENTO GRID) ─── */}
      <section id="platforms" className="relative py-20 sm:py-28 bg-gradient-to-b from-[#fff6ef] via-[#fff1e6] to-[#fef3ea] px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20">
        {/* Subtle Orangish Mesh Dot Texture (Aceternity Tech Depth) */}
        <div className="absolute inset-0 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.06] pointer-events-none" />

        {/* Luminous Top Section Border Highlight & Ambient Warm Beam */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-gradient-to-b from-orange-500/25 to-transparent blur-xl pointer-events-none" />

        {/* Radiant Ambient Warm Orange Blooms in Background (Lifting White Cards into Sharp Focus) */}
        <div className="absolute -top-32 -left-32 w-[650px] h-[650px] bg-gradient-to-br from-orange-500/20 via-amber-400/12 to-transparent blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 -right-40 w-[750px] h-[750px] bg-gradient-to-bl from-orange-500/20 via-amber-400/12 to-transparent blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-[800px] h-[450px] bg-gradient-to-tr from-amber-400/15 via-orange-400/10 to-transparent blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-[1680px] mx-auto relative z-10 space-y-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/80 border border-orange-200 text-xs font-bold text-orange-700">
                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                <span>THREE-COLUMN BENTO ARCHITECTURE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                All 7 Sovereign Technology Engines
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                Modular software platforms designed to run independently or interlink into a unified business machine.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                to="/pricing"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 uppercase tracking-wider transition-colors"
              >
                <span>Compare All Pricing Plans →</span>
              </Link>
            </div>
          </div>

          {/* Three-Column Bento Grid Container */}
          <BentoGrid>
            {/* ─── ROW 1: ITEM 1 (lg:col-span-7) — WaveConnect Flagship (Wide) ─── */}
            <BentoGridItem
              className="lg:col-span-7 p-2 sm:p-3 lg:p-4"
              hasDivider={true}
              onClick={() => navigate("/services/waveconnect")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[170px] font-medium shadow-2xs">
                      app.techwale.in/waveconnect
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      170K+ Msgs/Day
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/waveconnect-team-inbox.jpg"
                        alt="WaveConnect Team Inbox"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200/80 shadow-2xs">
                  <img src="/brand/waveconnect-logo.png" alt="WaveConnect" className="w-4 h-4 object-contain rounded-xs" />
                  <span>WhatsApp Platform</span>
                </span>
              }
              price="Starts ₹699/mo"
              title="WaveConnect — Shared WhatsApp Team Inbox"
              solves="5+ staff sharing 1 physical phone leads to lost customer leads and duplicate conflicting replies."
              description="Connect your official Meta WhatsApp Business API to a high-concurrency shared web console. Unlimited staff respond simultaneously from separate computers with collision detection and smart department routing."
              chips={["Multi-Agent Inbox", "Official Meta Cloud API", "Lower Per-Agent Rate", "Collision Prevention"]}
              ctaText="Deploy WaveConnect"
              externalUrl="https://chat.wavesandwires.in"
            />

            {/* ─── ROW 1: ITEM 2 (lg:col-span-5) — TeamWA Panel (Enlarged) ─── */}
            <BentoGridItem
              className="lg:col-span-5 p-2 sm:p-3 lg:p-4"
              onClick={() => navigate("/services/teamwa")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[150px] font-medium shadow-2xs">
                      app.techwale.in/teamwa
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                      12,552 Chats
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/teamwa-panel.png"
                        alt="TeamWA Panel"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200/80 shadow-2xs">
                  <img src="/brand/teamwa-logo.png" alt="TeamWA" className="w-4 h-4 object-contain rounded-xs" />
                  <span>Employee Oversight</span>
                </span>
              }
              price="Starts ₹799/mo"
              title="TeamWA Panel — Call & Chat Oversight"
              solves="Sales reps deleting client chats, concealing unauthorized discounts, or diverting deals offline."
              description="Centralized live monitoring console for business owners. Staff scan a 10-second QR link to stream all conversations across office phones into your management hub."
              chips={["Office Phones Tracked", "Anti-Leak Audit Ticker", "Deleted Chats Saved", "Live Call Stream"]}
              ctaText="Explore TeamWA"
              externalUrl="https://chat.wavesandwires.in/team-chat/docs.html"
            />

            {/* Inset Soft Horizontal Row Separator (Disconnected from outer edges) */}
            <div className="col-span-1 lg:col-span-12 my-5 sm:my-7 mx-4 sm:mx-12 lg:mx-20 h-[1.5px] bg-gradient-to-r from-transparent via-orange-300/80 to-transparent" />

            {/* ─── ROW 2: ITEM 3 (lg:col-span-5) — VendorFlow Gateway (Enlarged) ─── */}
            <BentoGridItem
              className="lg:col-span-5 p-2 sm:p-3 lg:p-4"
              hasDivider={true}
              onClick={() => navigate("/services/vendorflow")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[150px] font-medium shadow-2xs">
                      app.techwale.in/vendorflow
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      108 Groups Active
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/vendorflow-command-hub.jpg"
                        alt="VendorFlow Command Hub"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs">
                  <Workflow className="w-3.5 h-3.5 text-amber-600" />
                  <span>Vendor Automation</span>
                </span>
              }
              price="Starts ₹1,499/mo"
              title="VendorFlow — WhatsApp Stock Gateway"
              solves="Dozens of supplier WhatsApp groups flooding stock updates that require manual data entry."
              description="Vendors upload stock & mark sold directly via WhatsApp chat or Excel. Neural AI & regex standardize lists and update your database instantly."
              chips={["WhatsApp Stock Sync", "Auto Excel & PDF Ledger", "Instant Mark Sold", "AI Text Parser"]}
              ctaText="Explore VendorFlow"
              externalUrl="https://chat.wavesandwires.in/team-chat/docs.html"
            />

            {/* ─── ROW 2: ITEM 4 (lg:col-span-7) — Business CRM & ERP Flagship (Wide) ─── */}
            <BentoGridItem
              className="lg:col-span-7 p-2 sm:p-3 lg:p-4"
              onClick={() => navigate("/services/crm-erp")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[170px] font-medium shadow-2xs">
                      app.techwale.in/admin-erp
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                      2.4M Rows Ready
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/crm-admin-command-center.jpg"
                        alt="Business CRM & ERP Dashboard"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200/80 shadow-2xs">
                  <Database className="w-3.5 h-3.5 text-blue-600" />
                  <span>Core Operations</span>
                </span>
              }
              price="Starts ₹799/mo"
              title="Business CRM & Enterprise Admin ERP"
              solves="Scattered spreadsheets, manual TDS calculation errors, and untracked invoice payment balances."
              description="Tailor-made management dashboards with sequential GST invoicing, TDS withholding, credit note adjustments, role-based access control (RBAC), and automated vendor payout reconciliation."
              chips={["Sequential GST Invoices", "TDS & Commission Engine", "Role-Based RBAC", "Lead Auto-Conversion"]}
              ctaText="Deploy Business CRM"
              externalUrl="https://chat.wavesandwires.in"
            />

            {/* Inset Soft Horizontal Row Separator (Disconnected from outer edges) */}
            <div className="col-span-1 lg:col-span-12 my-5 sm:my-7 mx-4 sm:mx-12 lg:mx-20 h-[1.5px] bg-gradient-to-r from-transparent via-orange-300/80 to-transparent" />

            {/* ─── ROW 3: ITEM 5 (lg:col-span-4) — Storefront Web ─── */}
            <BentoGridItem
              className="lg:col-span-4 p-2 sm:p-3 lg:p-3.5"
              hasDivider={true}
              onClick={() => navigate("/services/storefront")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[150px] font-medium shadow-2xs">
                      app.techwale.in/storefront
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      &lt; 50ms Search
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/websites-ecommerce-storefront.png"
                        alt="Storefront Web"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200/80 shadow-2xs">
                  <Globe className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Web & E-Commerce</span>
                </span>
              }
              price="Starts ₹2,999/yr"
              title="Storefront Web — Sub-Second Portal"
              solves="Slow WordPress/Shopify sites crashing or lagging with 10,000+ catalog inventory items."
              description="Sub-second React customer portal with real-time catalog search, dynamic filters, cart, and instant Razorpay/PhonePe checkout."
              chips={["Sub-50ms React Search", "Razorpay & PhonePe Ready", "Dynamic Filters", "Auto WA Order Alerts"]}
              ctaText="Explore Storefront"
              externalUrl="https://numberwale.com"
            />

            {/* ─── ROW 3: ITEM 6 (lg:col-span-4) — AI Sales Bot ─── */}
            <BentoGridItem
              className="lg:col-span-4 p-2 sm:p-3 lg:p-3.5"
              hasDivider={true}
              onClick={() => navigate("/services/ai-customer-bot")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[150px] font-medium shadow-2xs">
                      app.techwale.in/sales-bot
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                      24/7 Active Bot
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/whatsapp-vendor-bot.jpg"
                        alt="AI Sales Bot"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200/80 shadow-2xs">
                  <Bot className="w-3.5 h-3.5 text-purple-600" />
                  <span>AI Customer Agent</span>
                </span>
              }
              price="Starts ₹799/mo"
              title="Customer AI WhatsApp Assistant"
              solves="Late-night customer inquiries going cold and lost due to unavailable off-hours sales staff."
              description="Autonomous AI agent operating 24/7 on your WhatsApp. Trained on your pricing and catalog, it answers FAQs and books hot leads."
              chips={["24/7 Hinglish AI Agent", "Auto CRM Lead Push", "Catalog Q&A", "Human Escalation"]}
              ctaText="Explore AI Bot"
              externalUrl="https://chat.wavesandwires.in"
            />

            {/* ─── ROW 3: ITEM 7 (lg:col-span-4) — Chrome Extension ─── */}
            <BentoGridItem
              className="lg:col-span-4 p-2 sm:p-3 lg:p-3.5"
              onClick={() => navigate("/services/browser-extension")}
              header={
                <div className="bg-white overflow-hidden relative select-none">
                  <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50/90 border-b border-slate-200/80 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded-md border border-slate-200/80 truncate max-w-[150px] font-medium shadow-2xs">
                      app.techwale.in/scraper-ext
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                      3+ Marketplaces
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] bg-white">
                      <img
                        src="/showcase/browser-extension-price-checker.png"
                        alt="Chrome Price Scraper"
                        className="w-full h-auto block object-contain object-top group-hover/bento:scale-[1.01] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              }
              badge={
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200/80 shadow-2xs">
                  <Zap className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Workflow Tools</span>
                </span>
              }
              price="Starts ₹499/mo"
              title="Chrome Scraper & Automation Extension"
              solves="Repetitive copy-pasting and manual competitor price lookups consuming 4+ hours daily."
              description="Live price comparison scraper across Amazon, Flipkart & Croma with automated form filling and direct CRM database sync."
              chips={["Multi-Store Scraper", "Manifest V3 Compliant", "Auto Form Filler", "1-Click CRM Sync"]}
              ctaText="Explore Extension"
              externalUrl="https://chat.wavesandwires.in/team-chat/docs.html"
            />

            {/* Inset Soft Horizontal Row Separator (Disconnected from outer edges) */}
            <div className="col-span-1 lg:col-span-12 my-5 sm:my-7 mx-4 sm:mx-12 lg:mx-20 h-[1.5px] bg-gradient-to-r from-transparent via-orange-300/80 to-transparent" />

            {/* ─── ROW 4: ITEM 8 (lg:col-span-12) — Turnkey All-in-One Enterprise Stack ─── */}
            <div className="lg:col-span-12 p-3 sm:p-5 lg:p-6">
              <div
                onClick={() => {
                  const el = document.getElementById("packages");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else navigate("/pricing");
                }}
                className="rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8 border border-orange-500/40 hover:border-orange-400 shadow-xl hover:shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden relative"
              >
              {/* Radiant Ambient Aura */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Left Content */}
              <div className="relative z-10 space-y-4 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-300 bg-orange-500/20 border border-orange-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                    <span>Save 25% · Turnkey Enterprise Stack</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                    ● Turnkey in 24 Hours
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-orange-300 transition-colors tracking-tight">
                      All Four Flagship Engines Connected into One Sovereign Machine
                    </h3>
                  </div>
                </div>

                {/* Solves Banner */}
                <div className="p-3 rounded-xl bg-orange-900/40 border border-orange-500/30 text-xs text-orange-200 flex items-start gap-2.5 max-w-2xl leading-relaxed shadow-2xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold shrink-0 mt-0.5 shadow-2xs">
                    ✓
                  </span>
                  <div>
                    <span className="font-bold text-orange-300">Solves: </span>
                    <span className="text-orange-100/90">4 separate software vendors, 4 disconnected logins, and messy manual data synchronization between customer chats and orders.</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Combine WaveConnect (shared team inbox), TeamWA (employee oversight), VendorFlow (supplier gateway), and Core CRM (sequential GST invoicing) into a single private database with zero monthly per-user licenses.
                </p>

                {/* Feature chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-200 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                    <Check className="w-3 h-3 text-orange-400" />
                    <span>4 Flagship Engines Linked</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-200 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                    <Check className="w-3 h-3 text-orange-400" />
                    <span>Single Sovereign Master DB</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-200 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                    <Check className="w-3 h-3 text-orange-400" />
                    <span>24-Hour Turnkey Setup</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-200 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                    <Check className="w-3 h-3 text-orange-400" />
                    <span>Save 25% Bundled Discount</span>
                  </span>
                </div>
              </div>

              {/* Right CTA */}
              <div className="relative z-10 shrink-0 w-full lg:w-auto">
                <div className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-all">
                  <span>Explore Turnkey Bundles</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
          </BentoGrid>
        </div>
      </section>

      {/* ─── 5. TURNKEY ALL-IN-ONE PACKAGES (WITH SUBTLE WARM GLOW TOUCH) ─── */}
      <section id="packages" className="relative py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 overflow-hidden bg-gradient-to-b from-amber-50/30 via-white to-orange-50/20">
        {/* Luminous Top Section Border Highlight & Ambient Beam */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-gradient-to-b from-amber-500/20 to-transparent blur-xl pointer-events-none" />

        {/* Soft Ambient Warm Aura in Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[350px] bg-gradient-to-r from-orange-400/10 via-amber-300/10 to-transparent blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-[1600px] mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Bundled Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Turnkey All-in-One Packs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Pre-integrated combinations of our platforms designed to take your sales and operations to autopilot.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch w-full">
            {bundledPackages.map((pkg, idx) => {
              const isRec = pkg.popular;

              return (
                <div key={idx} className="relative flex flex-col">
                  {/* Subtle glowing halo for recommended tier */}
                  {isRec && (
                    <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/25 via-amber-500/20 to-orange-500/25 rounded-2xl blur-lg pointer-events-none" />
                  )}

                  <div
                    className={`rounded-xl p-8 flex flex-col justify-between transition-all bg-white flex-1 relative ${
                      isRec
                        ? "border-2 border-orange-500 shadow-xl ring-2 ring-orange-500/10"
                        : "border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md"
                    }`}
                  >
                    {isRec && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-orange-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        Recommended
                      </div>
                    )}

                    <div className="space-y-5">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{pkg.name}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">{pkg.tagline}</p>
                        <div className="mt-4 flex items-baseline gap-1">
                          <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">
                            {pkg.monthlyFee.split(" ")[0]}
                          </span>
                          <span className="text-xs font-mono text-slate-500 uppercase font-semibold">
                            /month
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 font-mono">
                          One-time setup: {pkg.setupFee}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 space-y-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                          Included in this pack:
                        </span>
                        {pkg.includedServices.map((mod, mIdx) => (
                          <div key={mIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-slate-900">{mod.serviceName}: </span>
                              <span>{mod.tier}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6">
                      <a
                        href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                          `Hi Numberwale Tech! I want to deploy the "${pkg.name}" (${pkg.monthlyFee}). Please share details.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`w-full py-3.5 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider text-center block transition-all ${
                          isRec
                            ? "bg-orange-600 hover:bg-orange-700 text-white shadow-md shadow-orange-600/20"
                            : "bg-slate-900 hover:bg-slate-800 text-white"
                        }`}
                      >
                        Deploy {pkg.name}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 6. WHY NUMBERWALE TECH (3 CLEAN VALUE PILLARS) ─── */}
      <section className="relative py-24 bg-gradient-to-b from-orange-50/25 via-slate-50/60 to-white px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 overflow-hidden">
        {/* Luminous Top Section Border Highlight & Ambient Beam */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-gradient-to-b from-orange-500/20 to-transparent blur-xl pointer-events-none" />

        <div className="max-w-[1600px] mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-2 mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Why Growing Businesses Choose Sovereign Software
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Built by engineers who operate high-throughput telecom and e-commerce platforms.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 w-full">
            <div className="p-8 rounded-xl bg-white border border-slate-200 hover:border-orange-300 shadow-xs hover:shadow-lg transition-all duration-300 space-y-3 group">
              <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                ₹
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">Zero Per-User SaaS Taxes</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Stop paying ₹1,500 every month for each employee login. Our software is licensed flat with no per-seat penalties as your team scales.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-lg transition-all duration-300 space-y-3 group">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">100% Data Sovereignty</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Your customer conversations, leads, and financials remain in your private database, safe from external leakage or unauthorized snooping.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-white border border-slate-200 hover:border-slate-400 shadow-xs hover:shadow-lg transition-all duration-300 space-y-3 group">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Turnkey 24-Hour Deployment</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our engineering team configures, tests, and hardens your private VPS workspace. Your team starts using the system within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 7. BOTTOM CONVERSION CTA BANNER (WITH WARM SUNSET RIM) ─── */}
      <section className="relative py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 overflow-hidden">
        {/* Luminous Top Section Border Highlight & Ambient Beam */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/80 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-10 bg-gradient-to-b from-orange-500/15 to-transparent blur-lg pointer-events-none" />
        <div className="max-w-[1600px] mx-auto p-8 sm:p-14 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-2xl border border-orange-500/30 relative overflow-hidden w-full">
          {/* Warm Sunset Glow Orb on Right Corner */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-gradient-to-tl from-orange-500/25 via-amber-500/15 to-transparent blur-3xl pointer-events-none rounded-full" />

          <div className="space-y-2 max-w-2xl relative z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Ready to automate your WhatsApp & business operations?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Chat directly with our Mumbai engineering team on WhatsApp to arrange a live walkthrough tailored to your business.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto relative z-10">
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(
                "Hi Numberwale Tech! I want to schedule a demo of your platforms."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm text-center shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={`tel:${companyContact.phonePrimary.replace(/\s+/g, "")}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 text-center transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-slate-300" />
              <span>Call Us Direct</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
