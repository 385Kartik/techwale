/**
 * JSON-LD structured data. Imported only by the prerender step, so it adds nothing to the browser bundle.
 * Only facts that are visible on the site are published here (no ratings or reviews).
 */
import { servicesData } from "@/data/services";
import { serviceDetailsExtras } from "@/data/serviceDetailsExtras";
import { plainCopy, plainFeatures } from "@/data/plainCopy";
import { companyContact } from "@/data/company";
import { homeFaqs, pricingFaqs } from "@/data/faqs";
import { customSoftwareFaqs, toolsFaqs } from "@/data/compareData";
import { getSeo, SITE_NAME, SITE_URL } from "./meta";
import { hubs, isHub } from "@/data/seo-pages";
import { getDoc } from "@/data/seo-pages/content";
import { plainText } from "@/components/RichText";

type Node = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
/** The business's own public profiles (Google Business Profile, LinkedIn page, Instagram). */
const { linkedin, instagram, facebook, google } = companyContact.socials;
const SAME_AS: string[] = [linkedin, instagram, facebook, google];
const url = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;
const rupees = (fee: string) => fee.split("/")[0].replace(/[^\d]/g, "");

const organization: Node = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/techwale-logo.png`,
  slogan: companyContact.tagline,
  email: companyContact.email,
  telephone: companyContact.phonePrimary,
  priceRange: "₹499–₹3,499/mo",
  knowsAbout: [
    "WhatsApp Business API",
    "WhatsApp Shared Team Inbox",
    "Custom Software Development",
    "CRM & GST ERP Software",
    "WhatsApp AI Chatbots",
    "Vendor Inventory Automation",
  ],
  // Only real profiles of this business belong here; placeholder links (linkedin.com, github.com) confuse Google's entity match.
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  hasMap: google,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: companyContact.phonePrimary,
    email: companyContact.email,
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
};

const website: Node = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

const faqPage = (items: { question: string; answer: string }[]): Node => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

const serviceList = (): Node => ({
  "@type": "ItemList",
  itemListElement: servicesData.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.shortName,
    url: url(`/services/${s.id}`),
  })),
});

const breadcrumbs = (path: string, name: string): Node => {
  const trail: [string, string][] = [["Home", "/"]];
  if (path.startsWith("/services/")) trail.push(["Platforms", "/services"]);
  if (path.startsWith("/guides/")) trail.push(["Guides", "/guides"]);
  if (path.startsWith("/industries/")) trail.push(["Industries", "/industries"]);
  trail.push([name, path]);
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: url(p) })),
  };
};

/** Extra search descriptors per platform: former names and the category terms people search for. */
const softwareDescriptors: Record<string, { alternateName?: string[]; applicationSubCategory?: string; keywords?: string[] }> = {
  chatbox: {
    alternateName: ["WaveConnect", "ChatBox WhatsApp Business API", "TechWale ChatBox"],
    applicationSubCategory: "WhatsApp Business API platform",
    keywords: [
      "WhatsApp Business API",
      "WhatsApp Business API provider India",
      "WhatsApp Cloud API",
      "WhatsApp shared team inbox",
      "multi-agent WhatsApp",
      "bulk WhatsApp messages",
      "WhatsApp broadcast",
      "WhatsApp marketing software",
      "WhatsApp automation",
      "WhatsApp CRM",
      "green tick verification",
      "Click-to-WhatsApp ads",
      "abandoned cart recovery on WhatsApp",
      "COD order confirmation",
      "Instagram DM inbox",
      "WhatsApp chatbot",
      "WhatsApp drip campaigns",
      "Wati alternative",
      "Gallabox alternative",
      "KwikEngage alternative",
      "AiSensy alternative",
      "Interakt alternative",
    ],
  },
  chatsy: {
    alternateName: ["TeamWA", "TeamWA Panel", "TechWale ChatSy"],
    applicationSubCategory: "Employee WhatsApp monitoring software",
    keywords: [
      "employee WhatsApp monitoring software",
      "WhatsApp monitoring software",
      "WhatsApp team monitor",
      "WhatsApp tracking for sales teams",
      "monitor sales team WhatsApp",
      "monitor multiple WhatsApp numbers",
      "WhatsApp call log tracking",
      "WhatsApp call recording",
      "deleted WhatsApp message backup",
      "lead leakage",
      "sales team accountability",
      "DPDP Act employee monitoring",
      "StaffPeek alternative",
      "Callyzer alternative",
      "TeleCRM alternative",
    ],
  },
  vendorflow: {
    alternateName: ["VendorFlow Gateway", "TechWale VendorFlow"],
    applicationSubCategory: "WhatsApp inventory and vendor management bot",
    keywords: [
      "WhatsApp inventory management",
      "WhatsApp inventory automation",
      "WhatsApp stock update bot",
      "vendor stock management software",
      "vendor management software",
      "supplier price list automation",
      "multi-vendor inventory management",
      "bulk Excel inventory upload",
      "inventory management software for wholesalers",
      "inventory management for distributors",
      "prevent double selling",
      "vendor ledger statement on WhatsApp",
      "WhatsApp group automation",
      "AI price list parser",
    ],
  },
  "crm-erp": {
    alternateName: ["TechWale CRM", "TechWale ERP", "Business CRM & ERP"],
    applicationSubCategory: "CRM and GST billing software",
    keywords: [
      "CRM software India",
      "CRM for small business",
      "lead management software",
      "sales CRM",
      "WhatsApp CRM",
      "GST billing software",
      "GST invoice software",
      "CRM with GST invoicing",
      "ERP software for small business",
      "lead auto-assignment",
      "JustDial lead CRM",
      "vendor ledger software",
      "Zoho CRM alternative",
      "LeadSquared alternative",
      "Kylas alternative",
      "Vyapar alternative",
      "myBillBook alternative",
    ],
  },
  "ai-customer-bot": {
    alternateName: ["Vani", "AI Sales Bot", "TechWale Vani AI"],
    applicationSubCategory: "WhatsApp AI chatbot",
    keywords: [
      "WhatsApp AI chatbot",
      "AI sales bot",
      "WhatsApp chatbot for business",
      "Hinglish chatbot",
      "catalogue search on WhatsApp",
      "AI lead capture",
    ],
  },
};

const offer = (name: string, monthlyFee: string, setupFee: string, page: string): Node => ({
  "@type": "Offer",
  name,
  price: rupees(monthlyFee),
  priceCurrency: "INR",
  description: setupFee === "Free" ? `${monthlyFee}, no setup fee` : setupFee.startsWith("₹") ? `${monthlyFee}, one-time setup ${setupFee}` : `${monthlyFee}. ${setupFee}`,
  url: url(page),
});

export const getSchema = (pathname: string): Node | null => {
  const seo = getSeo(pathname);
  if (seo.noindex) return null;
  const { path } = seo;

  const graph: Node[] = [
    organization,
    website,
    {
      "@type": path === "/contact" ? "ContactPage" : path === "/about" ? "AboutPage" : "WebPage",
      "@id": `${url(path)}#webpage`,
      url: url(path),
      name: seo.title,
      description: seo.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": ORG_ID },
      primaryImageOfPage: seo.image,
    },
  ];

  const service = servicesData.find((s) => path === `/services/${s.id}`);

  if (path === "/") {
    graph.push(serviceList(), faqPage(homeFaqs));
  } else {
    const docName = getDoc(path)?.name ?? (isHub(path) ? hubs[path].name : undefined);
    graph.push(breadcrumbs(path, service?.shortName ?? docName ?? seo.title.split(/[|:]/)[0].trim()));
  }

  if (path === "/services") graph.push(serviceList());

  if (path === "/pricing") {
    graph.push(faqPage(pricingFaqs), {
      "@type": "OfferCatalog",
      name: "TechWale plans",
      itemListElement: servicesData.flatMap((s) => s.plans.map((p) => offer(`${s.shortName} ${p.name}`, p.monthlyFee, p.setupFee, `/services/${s.id}`))),
    });
  }

  if (path === "/tools") {
    graph.push(faqPage(toolsFaqs), {
      "@type": "WebApplication",
      "@id": `${url("/tools")}#webapp`,
      name: "TechWale Free WhatsApp Link & QR Code Generator",
      url: url("/tools"),
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@id": ORG_ID },
    });
  }

  if (path === "/custom-software") {
    graph.push(faqPage(customSoftwareFaqs), serviceList());
  }

  if (isHub(path)) {
    graph.push({
      "@type": "ItemList",
      itemListElement: hubs[path].docs.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: url(d.path) })),
    });
  }

  const doc = getDoc(path);
  if (doc) {
    graph.push(faqPage(doc.faqs));
    if (doc.kind === "guide") {
      graph.push({
        "@type": "Article",
        "@id": `${url(path)}#article`,
        headline: `${doc.h1} ${doc.accent}`,
        description: doc.metaDescription,
        abstract: doc.answer,
        datePublished: doc.published,
        dateModified: doc.updated,
        inLanguage: "en-IN",
        mainEntityOfPage: { "@id": `${url(path)}#webpage` },
        image: seo.image,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        articleSection: "Guides",
        wordCount: [doc.answer, ...doc.sections.flatMap((s) => [s.heading, ...(s.body ?? []), ...(s.bullets ?? []), ...(s.steps ?? []).map((st) => `${st.title} ${st.body}`)])]
          .map(plainText)
          .join(" ")
          .split(/\s+/).length,
      });
    } else {
      graph.push({
        "@type": "Service",
        "@id": `${url(path)}#service`,
        name: doc.name,
        serviceType: doc.name,
        description: doc.metaDescription,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "India" },
        url: url(path),
        ...(doc.kind === "industry" ? { audience: { "@type": "BusinessAudience", name: `${doc.name} businesses` } } : {}),
      });
    }
  }

  if (service) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${url(path)}#software`,
      name: service.shortName,
      ...softwareDescriptors[service.id],
      description: plainCopy[service.id]?.sub ?? service.description,
      url: url(path),
      image: `${SITE_URL}${service.image}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: service.id === "browser-extension" ? "Chrome" : "Web",
      featureList: plainFeatures[service.id]?.map((f) => f.title),
      offers: service.plans.map((p) => offer(`${service.shortName} ${p.name}`, p.monthlyFee, p.setupFee, path)),
      publisher: { "@id": ORG_ID },
    });
    const faqs = serviceDetailsExtras[service.id]?.faqs;
    if (faqs?.length) graph.push(faqPage(faqs.map((f) => ({ question: f.q, answer: f.a }))));
  }

  return { "@context": "https://schema.org", "@graph": graph };
};
