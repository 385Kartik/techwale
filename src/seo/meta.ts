import { servicesData } from "@/data/services";
import { legalDocuments } from "@/data/legal";
import { catalog, getMeta, hubs, isHub } from "@/data/seo-pages";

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
    title: "WhatsApp Business API, Team Inbox & CRM in India | TechWale",
    description:
      "Official WhatsApp Business API with a shared team inbox, chatbot and broadcasts, plus employee chat monitoring and a GST-ready CRM for Indian businesses.",
  },
  "/services": {
    title: "WhatsApp & Business Software Platforms | TechWale",
    description:
      "Seven ready-to-use platforms: team inbox, sales monitoring, vendor stock bot, CRM & ERP, online store, AI chatbot and Chrome extension. Clear monthly plans.",
  },
  "/pricing": {
    title: "WhatsApp, AI Bot & CRM Pricing from ₹499/mo | TechWale",
    description:
      "Compare TechWale plans for ChatBox, ChatSy, VendorFlow, Vani AI and Business CRM. Yearly, quarterly and monthly prices, no setup fee on most platforms.",
  },
  "/tools": {
    title: "Free WhatsApp Link Generator, QR Code & Widget | TechWale",
    description:
      "Generate free wa.me click-to-chat WhatsApp links, scannable QR codes and website chat buttons in seconds. No sign-up required.",
  },
  "/custom-software": {
    title: "Custom CRM & ERP Software Development in Mumbai | TechWale",
    description:
      "Custom CRM, GST ERP, WhatsApp automation bots and e-commerce software built in Mumbai. Launch in 24–48 hours on your own private database.",
  },
  "/integrations": {
    title: "Tech Stack & Integrations | TechWale",
    description:
      "The frameworks, databases, WhatsApp Cloud API and cloud tools behind every TechWale platform, and how they connect to your CRM, store and billing.",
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
  chatbox: {
    title: "WhatsApp Business API & Instagram Team Inbox | ChatBox",
    description:
      "Official WhatsApp Business API and Instagram DMs in one team inbox, with chatbot, campaigns and lead tools. A Wati and Gallabox alternative from ₹1,199/mo.",
  },
  chatsy: {
    title: "Employee WhatsApp Monitoring Software for Sales | ChatSy",
    description:
      "Monitor every sales team WhatsApp chat and call log on one dashboard. Link company phones by QR scan, keep deleted messages, reply from one inbox. From ₹699/mo.",
  },
  vendorflow: {
    title: "WhatsApp Inventory & Vendor Stock Management | VendorFlow",
    description:
      "Vendors send stock, price lists or Excel sheets on WhatsApp and your inventory updates itself. Mark items sold in chat, send vendor ledgers. From ₹1,999/mo.",
  },
  "crm-erp": {
    title: "CRM with GST Billing & Lead Management India | Business CRM",
    description:
      "Lead management CRM with auto-assignment, reminders, JustDial and website leads, orders, payments and GST billing in one dashboard. From ₹999/mo.",
  },
  storefront: {
    title: "WebCraft: Fast Online Store with UPI Checkout | TechWale",
    description:
      "WebCraft builds a quick online store with instant product search, Razorpay and PhonePe checkout and WhatsApp order updates. Monthly plans from ₹4,999.",
  },
  "ai-customer-bot": {
    title: "Vani AI: WhatsApp AI Sales Bot in Hindi & English | TechWale",
    description:
      "Vani AI answers customers on WhatsApp 24/7 in Hindi, Hinglish and English from your catalogue and offers, and passes hot leads to your team. From ₹1,299/mo.",
  },
  "browser-extension": {
    title: "PriceChecker: Price Comparison Chrome Extension | TechWale",
    description:
      "PriceChecker compares prices on Amazon, Flipkart and Croma in one click, captures product data and auto-fills forms with a custom Chrome extension.",
  },
};

/** Short URLs that render a service page; search engines should only see the /services/ version. */
export const ALIASES: Record<string, string> = Object.fromEntries(
  servicesData.map((s) => [`/${s.id}`, `/services/${s.id}`])
);

export const LEGAL_PATHS = Object.keys(legalDocuments).map((slug) => `/legal/${slug}`);

/** Search landing pages, guides and their hubs, all rendered by SeoDocPage. */
export const SEO_DOC_PATHS = new Set<string>([...Object.keys(hubs), ...catalog.map((d) => d.path)]);

/** Every page that should be prerendered and listed in the sitemap. */
export const INDEXABLE_PATHS: string[] = [
  ...Object.keys(staticPages),
  ...servicesData.map((s) => `/services/${s.id}`),
  ...SEO_DOC_PATHS,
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

  if (isHub(path)) {
    return { path, title: hubs[path].metaTitle, description: hubs[path].metaDescription, image: og("default") };
  }

  const doc = getMeta(path);
  if (doc) {
    return { path, title: doc.metaTitle, description: doc.metaDescription, image: og(doc.og ?? "default") };
  }

  const legal = path.startsWith("/legal/") ? legalDocuments[path.slice("/legal/".length)] : undefined;
  if (legal) {
    return {
      path,
      title: `${legal.title} | ${SITE_NAME}`,
      description: `${legal.title} for ${SITE_NAME} WhatsApp, CRM and business software platforms in India, in plain English. Last updated ${legal.lastUpdated}.`,
      image: og("default"),
    };
  }

  if (path === "/admin") {
    return {
      path,
      title: `Admin Leads | ${SITE_NAME}`,
      description: "TechWale internal leads administration panel.",
      image: og("default"),
      noindex: true,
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
