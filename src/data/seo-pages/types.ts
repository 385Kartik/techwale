/**
 * Search landing pages: solutions (what people search for), industries (who searches) and guides
 * (what they want to learn). Body strings accept [label](/path) links and **bold**.
 */
export interface DocSection {
  heading: string;
  body?: string[];
  bullets?: string[];
  /** Optional numbered steps rendered as a list. */
  steps?: { title: string; body: string }[];
}

export interface DocFaq {
  question: string;
  answer: string;
}

/** What every page needs in <head>, menus and the sitemap. Lives in catalog.ts. */
export interface DocMeta {
  kind: "solution" | "industry" | "guide";
  /** Canonical path, no trailing slash. */
  path: string;
  /** Short name used in breadcrumbs, menus and hub cards. */
  name: string;
  /** <title>: keyword first, under 60 characters where possible. */
  metaTitle: string;
  /** Meta description, 140–160 characters. */
  metaDescription: string;
  /** ISO date the facts on the page were last checked. */
  updated: string;
  /** Platform whose social card image the page uses; the default card when absent. */
  og?: string;
  /** Platforms that solve this, by service id, best match first. Platform pages link back to these. */
  products: string[];
}

/** The page copy. Lives in solutions.ts, industries.ts and guides.ts, joined to the catalog by path. */
interface BaseContent {
  path: string;
  /** H1 is `h1` followed by the highlighted `accent`. */
  h1: string;
  accent: string;
  sub: string;
  sections: DocSection[];
  faqs: DocFaq[];
  /** Other search pages to link from this one. */
  related: string[];
  /** Prefilled WhatsApp message for the call to action. */
  waText: string;
}

export interface SolutionContent extends BaseContent {
  /** Capability cards shown under the hero. */
  features: { title: string; desc: string }[];
}

export interface IndustryContent extends BaseContent {
  /** The everyday problems of this trade, said the way owners say them. */
  pains: string[];
  /** What changes once WhatsApp is set up properly. */
  plays: { title: string; desc: string }[];
}

export interface GuideContent extends BaseContent {
  published: string;
  readMinutes: number;
  /** Two or three sentences that answer the search in full, shown first (answer engines quote this). */
  answer: string;
}

type Meta<K extends DocMeta["kind"]> = DocMeta & { kind: K };
export type SolutionDoc = Meta<"solution"> & SolutionContent;
export type IndustryDoc = Meta<"industry"> & IndustryContent;
export type GuideDoc = Meta<"guide"> & GuideContent;
export type SeoDoc = SolutionDoc | IndustryDoc | GuideDoc;
