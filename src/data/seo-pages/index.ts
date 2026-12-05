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
      "How real estate, education, D2C, wholesale, clinics and travel businesses in India use WhatsApp to reply faster, follow up and sell more.",
    h1: "WhatsApp, set up for",
    accent: "how your trade sells",
    sub: "Every business uses WhatsApp differently. Pick yours to see the setup that works for it.",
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
    docs: guideMetas,
  },
} as const;

export type HubPath = keyof typeof hubs;
export const isHub = (path: string): path is HubPath => path in hubs;
