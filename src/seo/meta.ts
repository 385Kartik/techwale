import { servicesData } from "@/data/services";
import { legalDocuments } from "@/data/legal";

/** Public origin used for canonicals, social cards, structured data and the sitemap. */
export const SITE_URL = "https://techwale.in";
export const SITE_NAME = "TechWale";

export interface Seo {
  /** Canonical path of the page, without a trailing slash (except "/"). */
  path: string;
  title: string;
  description: string;
  image: string;
  noindex?: boolean;
}

const og = (name: string) => `${SITE_URL}/og/${name}.jpg`;

const staticPages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "WhatsApp Team Inbox, CRM & Automation Software in India | TechWale",
    description:
      "Shared WhatsApp team inbox, employee chat monitoring, vendor automation and GST-ready CRM for Indian businesses. Flat monthly price, no per-user fees.",
  },
  "/services": {
    title: "WhatsApp & Business Software Platforms | TechWale",
    description:
      "Seven ready-to-use platforms: team inbox, sales monitoring, vendor stock bot, CRM & ERP, online store, AI chatbot and Chrome extension. Flat pricing.",
  },
  "/pricing": {
    title: "Pricing: WhatsApp CRM & Automation Plans from ₹499/mo | TechWale",
    description:
      "Compare flat monthly plans and all-in-one bundles from TechWale. No per-seat fees, setup in 24–48 hours, and 2 months free on annual billing.",
  },
  "/compare": {
    title: "TechWale vs Wati, Gallabox, AiSensy & Zoho CRM | Compare",
    description:
      "Compare TechWale WaveConnect & CRM against Wati, Gallabox, Interakt, AiSensy and Zoho CRM. Flat ₹699/mo pricing, zero per-user fees and 0% Meta API markup.",
  },
  "/tools": {
    title: "Free WhatsApp Link Generator, QR Code & Widget Tool | TechWale",
    description:
      "Generate free wa.me click-to-chat WhatsApp links, scannable QR codes and website chat buttons in seconds. No sign-up required.",
  },
  "/custom-software": {
    title: "Custom Software, CRM & ERP Development Company in Mumbai | TechWale",
    description:
      "Custom CRM, GST ERP, WhatsApp automation bots and e-commerce software built in Mumbai. Launch in 24–48 hours on your own private database.",
  },
  "/integrations": {
    title: "Tech Stack & Integrations | TechWale",
    description:
      "The proven frameworks, databases, WhatsApp APIs and cloud tools behind every TechWale platform.",
  },
  "/about": {
    title: "About TechWale: Software Company in Mumbai",
    description:
      "TechWale is a Mumbai software team from the engineers behind Numberwale.com, building WhatsApp tools and business software that runs at scale.",
  },
  "/contact": {
    title: "Contact TechWale: Book a Free Demo on WhatsApp",
    description:
      "Talk to the engineers who will build your platform. Message us on WhatsApp at +91 74174 84184 or send your requirements. We reply within one business day.",
  },
};

const serviceSeo: Record<string, { title: string; description: string }> = {
  waveconnect: {
    title: "WhatsApp Shared Team Inbox for Multiple Agents | WaveConnect",
    description:
      "Let your whole team reply from one official WhatsApp number. Auto-assign chats, add private notes and send broadcasts. From ₹699/mo, no per-user fees.",
  },
  teamwa: {
    title: "WhatsApp Monitoring Software for Sales Teams | TeamWA",
    description:
      "See every sales team WhatsApp chat and call log on one screen. Connect office phones by QR scan and keep deleted messages. From ₹799/mo flat.",
  },
  vendorflow: {
    title: "WhatsApp Inventory Automation for Vendors | VendorFlow",
    description:
      "Vendors send stock lists or Excel files on WhatsApp and your catalog updates automatically. Mark items sold in chat. From ₹1,499/mo.",
  },
  "crm-erp": {
    title: "CRM with GST Invoicing & Lead Management | TechWale CRM",
    description:
      "Track leads, create GST invoices, handle TDS and see real profit in one dashboard. CRM and ERP built for Indian businesses, from ₹799/mo.",
  },
  storefront: {
    title: "Fast E-Commerce Website with UPI Payments | TechWale",
    description:
      "A quick online store with instant product search, Razorpay and PhonePe checkout and WhatsApp order updates. From ₹2,999 per year.",
  },
  "ai-customer-bot": {
    title: "WhatsApp AI Chatbot in Hindi & English | TechWale",
    description:
      "An AI WhatsApp assistant that answers customers 24/7, recommends products and passes hot leads to your team. Hindi, Hinglish and English.",
  },
  "browser-extension": {
    title: "Price Comparison Chrome Extension Development | TechWale",
    description:
      "Compare prices on Amazon, Flipkart and Croma in one click, capture product data and auto-fill forms with a custom Chrome extension.",
  },
};

/** Short URLs that render a service page; search engines should only see the /services/ version. */
export const ALIASES: Record<string, string> = Object.fromEntries(
  servicesData.map((s) => [`/${s.id}`, `/services/${s.id}`])
);

export const LEGAL_PATHS = Object.keys(legalDocuments).map((slug) => `/legal/${slug}`);

/** Every page that should be prerendered and listed in the sitemap. */
export const INDEXABLE_PATHS: string[] = [
  ...Object.keys(staticPages),
  ...servicesData.map((s) => `/services/${s.id}`),
  ...LEGAL_PATHS,
];

export const getSeo = (pathname: string): Seo => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const path = ALIASES[clean] ?? clean;

  if (staticPages[path]) {
    return { path, ...staticPages[path], image: og("default") };
  }

  const serviceId = path.startsWith("/services/") ? path.slice("/services/".length) : "";
  if (serviceSeo[serviceId]) {
    return { path, ...serviceSeo[serviceId], image: og(serviceId) };
  }

  const legal = path.startsWith("/legal/") ? legalDocuments[path.slice("/legal/".length)] : undefined;
  if (legal) {
    return {
      path,
      title: `${legal.title} | ${SITE_NAME}`,
      description: `${legal.title} for ${SITE_NAME} products and services. Last updated ${legal.lastUpdated}.`,
      image: og("default"),
    };
  }

  return {
    path,
    title: `Page not found | ${SITE_NAME}`,
    description: "The page you are looking for does not exist.",
    image: og("default"),
    noindex: true,
  };
};
