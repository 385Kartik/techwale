export interface CompetitorRow {
  feature: string;
  techwale: string;
  wati: string;
  gallabox: string;
  aisensyInterakt: string;
  traditionalCrm: string;
}

export const competitorComparisonRows: CompetitorRow[] = [
  {
    feature: "Pricing model",
    techwale: "Flat ₹699–₹2,199/mo (no per-user fees)",
    wati: "Per-seat + tier upgrades (₹2,499+/mo)",
    gallabox: "Quarterly/annual lock-in + seat limits",
    aisensyInterakt: "₹999–₹1,500+/mo + paid add-ons",
    traditionalCrm: "₹1,000–₹3,000+ per user/month",
  },
  {
    feature: "Meta WhatsApp API markup",
    techwale: "0% markup (pay Meta directly)",
    wati: "Markup on conversation credits",
    gallabox: "Standard BSP conversation rates",
    aisensyInterakt: "Wallet top-up / markup on tiers",
    traditionalCrm: "Requires 3rd-party BSP connector",
  },
  {
    feature: "Data & database ownership",
    techwale: "Your own private PostgreSQL database",
    wati: "Shared vendor cloud",
    gallabox: "Shared vendor cloud",
    aisensyInterakt: "Shared vendor cloud",
    traditionalCrm: "Shared vendor cloud",
  },
  {
    feature: "GST invoicing, TDS & ERP",
    techwale: "Built-in CRM + GST/TDS ERP",
    wati: "Not included (external CRM needed)",
    gallabox: "Basic pipeline only",
    aisensyInterakt: "Not included",
    traditionalCrm: "Separate accounting add-on",
  },
  {
    feature: "Employee phone chat monitoring",
    techwale: "TeamWA QR monitoring included/add-on",
    wati: "Not available",
    gallabox: "Not available",
    aisensyInterakt: "Not available",
    traditionalCrm: "Not available",
  },
  {
    feature: "Vendor WhatsApp stock automation",
    techwale: "VendorFlow AI & Excel bot",
    wati: "Not available",
    gallabox: "Not available",
    aisensyInterakt: "Not available",
    traditionalCrm: "Custom integration required",
  },
  {
    feature: "Custom software & onboarding",
    techwale: "24–48 hr setup by Mumbai engineers",
    wati: "Self-serve / ticket support",
    gallabox: "Self-serve / onboarding call",
    aisensyInterakt: "Self-serve / ticket support",
    traditionalCrm: "Months of agency consulting",
  },
];

export const compareFaqs = [
  {
    question: "Why is TechWale cheaper than Wati and Gallabox for growing teams?",
    answer:
      "Most WhatsApp Business API providers charge per user seat or lock you into quarterly/annual plans with conversation markups. TechWale charges one flat monthly fee starting at ₹699/mo with zero per-user fees and zero markup on official Meta API charges.",
  },
  {
    question: "Can I migrate from Wati, Gallabox, AiSensy, or Interakt to TechWale?",
    answer:
      "Yes. Because WaveConnect runs on the official Meta WhatsApp Cloud API, our Mumbai engineering team migrates your approved templates, contacts, and routing workflows in 24 to 48 hours with minimal downtime.",
  },
  {
    question: "How does TechWale compare to Zoho CRM or HubSpot for Indian businesses?",
    answer:
      "Zoho and HubSpot are general CRMs that charge per user and require third-party plugins for WhatsApp. TechWale combines a shared WhatsApp team inbox, GST invoicing, TDS ledgers, and lead pipelines in one flat-rate system built for Indian workflows.",
  },
  {
    question: "Does TechWale also build custom software and ERP systems?",
    answer:
      "Yes. Beyond our 7 ready-to-launch platforms, our Mumbai software team customizes workflows, builds bespoke ERP/CRM modules, and integrates with Tally, Razorpay, Shopify, and internal databases.",
  },
];

export const toolsFaqs = [
  {
    question: "Is the TechWale WhatsApp Link & QR Code Generator completely free?",
    answer:
      "Yes. You can generate unlimited wa.me click-to-chat links, QR codes, and website WhatsApp button snippets without creating an account or paying anything.",
  },
  {
    question: "Do wa.me links expire?",
    answer:
      "No. Official wa.me links never expire as long as your WhatsApp or WhatsApp Business number remains active.",
  },
  {
    question: "How do I handle hundreds of chats once customers click my WhatsApp link?",
    answer:
      "Once your link brings in leads, a single phone quickly becomes a bottleneck. WaveConnect connects your official WhatsApp number to a shared team inbox with auto-assignment, private notes, and an AI sales bot for ₹699/month flat.",
  },
  {
    question: "How much does the WhatsApp Business API cost in India?",
    answer:
      "Meta charges per conversation category (marketing, utility, authentication, or service). With TechWale WaveConnect, you pay Meta's official rates directly with 0% markup plus a flat ₹699–₹2,199/month platform fee.",
  },
];

export const customSoftwareFaqs = [
  {
    question: "What types of custom software does TechWale build in Mumbai?",
    answer:
      "We build custom CRM and ERP systems, GST/TDS billing portals, WhatsApp automation bots, vendor stock management systems, high-speed e-commerce storefronts, and custom Chrome extensions.",
  },
  {
    question: "How fast can TechWale launch a custom CRM or ERP compared to traditional agencies?",
    answer:
      "Traditional software agencies take 3 to 6 months to build from scratch. Because TechWale starts from 7 battle-tested production platforms, we deploy turnkey setups in 24–48 hours and deliver custom modules in days instead of months.",
  },
  {
    question: "Who owns the database and source data?",
    answer:
      "Your business owns 100% of its customer, inventory, and financial data in a dedicated PostgreSQL database—never locked inside a multi-tenant SaaS vendor's cloud.",
  },
  {
    question: "What tech stack do you use for custom development?",
    answer:
      "We engineer platforms using React, TypeScript, Node.js, PostgreSQL, Redis, Docker, and the official Meta WhatsApp Cloud API.",
  },
];
