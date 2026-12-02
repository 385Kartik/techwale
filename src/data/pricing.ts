export interface BundledPack {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  idealFor: string;
  setupFee: string;
  monthlyFee: string;
  annualSavingsNote?: string;
  popular?: boolean;
  includedServices: {
    serviceName: string;
    tier: string;
    details: string;
  }[];
  keyBenefits: string[];
  ctaText: string;
}

export interface CalculatorModule {
  id: string;
  title: string;
  category: "whatsapp" | "crm" | "web" | "bot";
  defaultSelected: boolean;
  options: {
    id: string;
    label: string;
    setupPrice: number;
    monthlyPrice: number;
    description: string;
  }[];
}

export const bundledPackages: BundledPack[] = [
  {
    id: "starter-pack",
    name: "Shop & Lead Starter Pack",
    badge: "Solo & Retail",
    tagline: "Essential digital storefront + WhatsApp lead capture for small businesses & modern shops.",
    idealFor: "Retail stores, local service professionals, boutique consultants, and solo entrepreneurs.",
    setupFee: "₹9,999",
    monthlyFee: "₹1,999 / mo",
    annualSavingsNote: "Pay Annually: Get 2 Months Free (₹19,999 / year)",
    popular: false,
    includedServices: [
      {
        serviceName: "Basic Storefront Website",
        tier: "Standard",
        details: "Fast responsive React website + product showcase + direct WhatsApp ordering"
      },
      {
        serviceName: "Basic Lead CRM",
        tier: "Lightweight",
        details: "Clean customer & lead tracker with Excel export and order status stages"
      },
      {
        serviceName: "ChatBox WhatsApp API & Team Inbox",
        tier: "Basic (2 Agents)",
        details: "Shared WhatsApp inbox so you and your assistant handle chats together"
      },
      {
        serviceName: "Customer Menu Bot",
        tier: "Basic",
        details: "Interactive automated greetings, pricing FAQ buttons, and business hours reply"
      }
    ],
    keyBenefits: [
      "Launch your entire digital sales engine in under 48 hours",
      "Zero per-seat licensing — flat monthly hosting and system maintenance",
      "Automatic lead capture straight from WhatsApp into your CRM dashboard",
      "Dedicated onboarding engineer guiding you through setup"
    ],
    ctaText: "Get Starter Pack"
  },
  {
    id: "dealer-pack",
    name: "Trader & Dealer Automation Pack",
    badge: "Most Popular",
    tagline: "High-speed vendor automation + multi-employee chat oversight for wholesalers & traders.",
    idealFor: "Wholesale merchants, VIP number brokers, distributors, and businesses managing field sales teams.",
    setupFee: "₹14,999",
    monthlyFee: "₹3,999 / mo",
    annualSavingsNote: "Pay Annually: Get 2 Months Free (₹39,999 / year)",
    popular: true,
    includedServices: [
      {
        serviceName: "VendorFlow WhatsApp Inventory Bot",
        tier: "Standard (AI + Excel)",
        details: "Vendors upload stock & mark sold via WhatsApp text or Excel with auto-discount captions"
      },
      {
        serviceName: "ChatSy Employee WhatsApp Monitoring",
        tier: "Plus (4-6 Phones)",
        details: "Central dashboard monitoring all sales agents' WhatsApp conversations in real time"
      },
      {
        serviceName: "ChatBox WhatsApp API & Team Inbox",
        tier: "Plus (4 Agents)",
        details: "Shared customer support inbox with collision prevention and lead webhooks"
      },
      {
        serviceName: "Operations CRM & Invoicing",
        tier: "Plus Tier",
        details: "Orders, customer ledger, basic GST invoicing, and inventory tracking"
      }
    ],
    keyBenefits: [
      "Eliminate 4+ hours of daily manual spreadsheet updates from vendors",
      "Prevent customer leakage by monitoring all employee sales conversations centrally",
      "Instant 'Mark Sold' on WhatsApp prevents costly double-booking errors",
      "7-Day Free Trial available on the VendorFlow Gateway module"
    ],
    ctaText: "Deploy Trader Pack"
  },
  {
    id: "enterprise-suite",
    name: "Complete Business Power Suite",
    badge: "Full Ecosystem",
    tagline: "Every platform connected, for businesses that want to run everything in one place.",
    idealFor: "High-volume dealerships, multi-city trading firms, and enterprises requiring sovereign platforms.",
    setupFee: "₹29,999",
    monthlyFee: "₹6,999 / mo",
    annualSavingsNote: "Pay Annually: Get 2 Months Free (₹69,999 / year)",
    popular: false,
    includedServices: [
      {
        serviceName: "High-Performance Storefront",
        tier: "Pro E-Commerce",
        details: "Sub-second React portal with live DB search, cart, and Razorpay/PhonePe payment gateway"
      },
      {
        serviceName: "TechWale Enterprise ERP",
        tier: "Full Enterprise Spec",
        details: "Sequential GST invoices, automated TDS, credit notes, vendor settlements, and audit logs"
      },
      {
        serviceName: "VendorFlow WhatsApp Inventory Bot (Pro)",
        tier: "Pro Suite",
        details: "Full AI neural parser, bulk Excel upload, and automated PDF balance ledger generation"
      },
      {
        serviceName: "ChatSy Employee WhatsApp Monitoring (Pro)",
        tier: "Pro (Up to 15 Phones)",
        details: "Multi-session monitoring with keyword alert triggers, media backup, and chat export"
      },
      {
        serviceName: "ChatBox WhatsApp API & Team Inbox (Pro)",
        tier: "Pro (15 Agents)",
        details: "Unlimited department routing, broadcast campaigns, and direct CRM webhooks"
      },
      {
        serviceName: "Customer AI Sales Agent",
        tier: "Groq/LLaMA-3 AI",
        details: "Autonomous 24/7 sales assistant that negotiates, checks stock, and defers complex leads"
      }
    ],
    keyBenefits: [
      "Every single tool working together in perfect real-time database synchronization",
      "Sovereign cloud deployment with 100% data privacy and automated daily backups",
      "Zero per-seat software licensing across your entire company workforce",
      "Dedicated principal software architect on call with priority 1-hour SLA"
    ],
    ctaText: "Launch Complete Suite"
  }
];

export const calculatorModules: CalculatorModule[] = [
  {
    id: "storefront",
    title: "1. Customer Website / Storefront",
    category: "web",
    defaultSelected: true,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "Client already has an external website" },
      { id: "web-basic", label: "Basic React Storefront", setupPrice: 6999, monthlyPrice: 250, description: "Fast catalog + WhatsApp order buttons (Billed ₹2,999/yr)" },
      { id: "web-pro", label: "Pro E-Commerce", setupPrice: 14999, monthlyPrice: 999, description: "Sub-second search, Cart, Razorpay/PhonePe, Live DB sync" }
    ]
  },
  {
    id: "crm",
    title: "2. CRM with GST Billing & ERP (Business CRM)",
    category: "crm",
    defaultSelected: true,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "No CRM required" },
      { id: "crm-basic", label: "Basic CRM (Lead Management)", setupPrice: 4999, monthlyPrice: 799, description: "Lead tracking, simple orders, customer directory" },
      { id: "crm-plus", label: "Plus CRM (GST Billing & Staff Roles)", setupPrice: 14999, monthlyPrice: 1799, description: "Role permissions, GST invoicing, lead auto-assignment" },
      { id: "crm-pro", label: "Pro ERP (TDS, Credit Notes & Ledgers)", setupPrice: 24999, monthlyPrice: 2999, description: "TDS, GST, Credit Notes, Vendor Statements, Audit Logs" }
    ]
  },
  {
    id: "chatbox",
    title: "3. WhatsApp Business API & Team Inbox (ChatBox)",
    category: "whatsapp",
    defaultSelected: true,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "No shared inbox required" },
      { id: "wc-basic", label: "Basic (2 Support Agents)", setupPrice: 1499, monthlyPrice: 699, description: "Single unified inbox, canned quick replies" },
      { id: "wc-plus", label: "Plus (5 Support Agents)", setupPrice: 2499, monthlyPrice: 1299, description: "Auto-assignment, internal team notes, CRM webhooks" },
      { id: "wc-pro", label: "Pro (15 Support Agents)", setupPrice: 4499, monthlyPrice: 2199, description: "Unlimited teams, broadcast campaigns, priority SLA" }
    ]
  },
  {
    id: "chatsy",
    title: "4. Employee WhatsApp Monitoring (ChatSy)",
    category: "whatsapp",
    defaultSelected: false,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "No employee monitoring needed" },
      { id: "team-basic", label: "Basic (2 Employee Phones)", setupPrice: 1999, monthlyPrice: 799, description: "Live message feed, shareable QR scan link (~₹400/phone)" },
      { id: "team-plus", label: "Plus (6 Employee Phones)", setupPrice: 3499, monthlyPrice: 1799, description: "Department tags, media viewer, keyword triggers (~₹300/phone)" },
      { id: "team-pro", label: "Pro (15 Employee Phones)", setupPrice: 5999, monthlyPrice: 3499, description: "Chat export, unlimited history, CRM auto-sync (~₹233/phone)" }
    ]
  },
  {
    id: "vendorflow",
    title: "5. WhatsApp Inventory & Vendor Automation (VendorFlow)",
    category: "bot",
    defaultSelected: false,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "No vendor automation required" },
      { id: "vf-basic", label: "Basic (Chat Stock & Sold)", setupPrice: 1999, monthlyPrice: 1499, description: "Text number ingestion, mark sold commands, balance check" },
      { id: "vf-std", label: "Standard (Excel Upload + AI)", setupPrice: 3499, monthlyPrice: 1999, description: "Bulk Excel/CSV upload, caption discounts, Groq AI parser" },
      { id: "vf-pro", label: "Pro Suite (PDF Ledgers + Webhook)", setupPrice: 4999, monthlyPrice: 2499, description: "Automated PDF ledger generation, DB sync, priority queue" }
    ]
  },
  {
    id: "bot",
    title: "6. Customer AI WhatsApp Assistant",
    category: "bot",
    defaultSelected: false,
    options: [
      { id: "none", label: "Not Needed", setupPrice: 0, monthlyPrice: 0, description: "No customer bot required" },
      { id: "bot-basic", label: "Basic Menu/Button Bot", setupPrice: 1999, monthlyPrice: 799, description: "Interactive buttons, FAQ deflection, business greeting" },
      { id: "bot-ai", label: "Plus AI Sales Agent (Groq)", setupPrice: 3999, monthlyPrice: 1499, description: "Trained on company data, product recommendations, lead push" }
    ]
  }
];

export const standardInclusions = [
  "Zero Per-Seat Taxes (Unlimited agents/staff on supported plans)",
  "Managed Cloud Hosting, Edge CDN & SSL Security Certificates Included",
  "Daily Automated Database Backups & Zero-Loss Recovery Architecture",
  "Pre-configured REST APIs & Webhook endpoints for external tools",
  "1-Click Deployable Docker / Node.js Backends with PM2 Supervisors",
  "Direct Principal Software Engineer Support over WhatsApp"
];
