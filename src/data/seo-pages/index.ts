/**
 * Light entry for the search pages: only titles, descriptions and paths. Safe to import from the main
 * bundle (menus, <head>, sitemap). Page copy is in ./content and loads with SeoDocPage.
 */
import { catalog } from "./catalog";
import type { DocMeta } from "./types";

export { catalog };
export type * from "./types";

const ofKind = (kind: DocMeta["kind"]) => catalog.filter((d) => d.kind === kind);
export const solutionMetas = ofKind("solution");
export const industryMetas = ofKind("industry");
export const guideMetas = ofKind("guide");

const byPath = new Map(catalog.map((d) => [d.path, d]));
export const getMeta = (path: string): DocMeta | undefined => byPath.get(path);

/** Hub pages that list a group of search pages. */
export const hubs = {
  "/industries": {
    name: "Industries",
    metaTitle: "WhatsApp CRM & Automation by Industry | TechWale",
    metaDescription:
      "How real estate, education, D2C, auto dealers, jewellers, insurance, wholesale, clinics and travel businesses use WhatsApp to reply faster and sell more.",
    h1: "WhatsApp, set up for",
    accent: "how your trade sells",
    sub: "Every business uses WhatsApp differently. Pick yours to see the setup that works for it.",
    intro: [
      "Indian customers ask for prices, send photos, confirm orders and complain on WhatsApp. What changes from trade to trade is the rhythm: a property buyer needs a site visit, a parent needs the fee structure, a D2C shopper needs their COD order confirmed, and a distributor's vendors need their stock updated without anyone typing it in.",
      "Each page here shows the everyday problems of that trade, the WhatsApp setup that fixes them, and which TechWale platforms do the work: [ChatBox](/services/chatbox) for the shared inbox on the official API, [ChatSy](/services/chatsy) for sales teams on company phones, [Business CRM](/services/crm-erp) for follow-ups and GST billing, [Vani AI](/services/ai-customer-bot) for replies at any hour and [VendorFlow](/services/vendorflow) for supplier stock.",
      "Don't see your trade? The [WhatsApp CRM overview](/whatsapp-crm) covers the setup most businesses start with, or message us and we'll map it to how you sell.",
    ],
    docs: industryMetas,
  },
  "/guides": {
    name: "Guides",
    metaTitle: "WhatsApp Business Guides for Indian Businesses | TechWale",
    metaDescription:
      "Plain-English guides to the WhatsApp Business API: pricing in rupees, templates, avoiding bans, choosing a WhatsApp CRM and Zoho integration.",
    h1: "WhatsApp Business guides,",
    accent: "in plain English",
    sub: "Pricing, templates, verification and setup, written by the team that runs WhatsApp systems for Indian businesses every day.",
    intro: [
      "Every guide starts with a short answer and then the detail. Meta's rules and prices change often, so each guide shows the date its facts were last checked against Meta's own documentation.",
      "New to the API? Read them in this order: [app vs API](/guides/whatsapp-business-app-vs-api), [business verification](/guides/meta-business-verification-india), [pricing in rupees](/guides/whatsapp-business-api-pricing-india), then [message templates](/guides/whatsapp-message-templates) and [messaging limits](/guides/whatsapp-messaging-limits) before your first campaign.",
    ],
    docs: guideMetas,
  },
} as const;

export type HubPath = keyof typeof hubs;
export const isHub = (path: string): path is HubPath => path in hubs;
