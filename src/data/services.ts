export interface PricingTier {
  name: string;
  setupFee: string;
  monthlyFee: string;
  periodLabel?: string;
  recommended?: boolean;
  /** Per-month price for each billing period, when the plan has period pricing. */
  billing?: { yearly: number; quarterly: number; monthly: number };
  /** Add-on shown under the price, e.g. AI credits. */
  extra?: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortName: string;
  category: "whatsapp" | "crm" | "web" | "bot" | "tool";
  categoryLabel: string;
  tagline: string;
  description: string;
  tags: string[];
  features: string[];
  deliverables: string[];
  techStack: string[];
  icon: string;
  logo?: string;
  badge: string;
  liveStatus: string;
  image: string;
  mockupType: "browser" | "phone" | "terminal";
  previewSubtitle: string;
  previewMetric: { val: string; label: string };
  externalUrl: string;
  externalUrlLabel: string;
  demoNote?: string;
  plans: PricingTier[];
  /** Short notes shown under the plans: add-ons, custom plans, taxes. */
  pricingNotes?: string[];
  architectureNotes: string;
  targetAudience: string;
}

/** Custom website and CRM on a monthly subscription. Also the WebCraft plans. */
export const managedPlans: PricingTier[] = [
  {
    name: "Launch",
    setupFee: "Free",
    monthlyFee: "₹4,999 / mo",
    extra: "Best for: new businesses, service providers and small teams",
    features: [
      "Custom website designed around your business",
      "CRM to track leads and customers",
      "Admin panel, no coding needed",
      "Automatic emails for signup, login, orders and offers",
      "Hosting, maintenance and security managed by us",
      "Regular updates as your business grows"
    ]
  },
  {
    name: "Automate",
    setupFee: "Free",
    monthlyFee: "₹8,999 / mo",
    recommended: true,
    extra: "Best for: businesses that sell online or get many WhatsApp messages",
    features: [
      "Everything in Launch",
      "Online store with online payment (Razorpay / PhonePe)",
      "WhatsApp automation for auto-replies and updates",
      "Capacity set up to fit you, so you never overpay",
      "Priority support",
      "Optional add-on: SMS (TRAI-DLT fee at actuals, 0% commission)"
    ]
  },
  {
    name: "Scale",
    setupFee: "Free",
    monthlyFee: "₹14,999 / mo",
    extra: "Best for: growing businesses ready to let AI answer repeat questions",
    features: [
      "Everything in Automate",
      "Custom AI WhatsApp assistant, 24/7",
      "Optional add-on: SMS (TRAI-DLT fee at actuals, 0% commission)",
      "High-capacity servers for growth",
      "A dedicated point of contact"
    ]
  }
];

export const managedNotes = [
  "This is a subscription: you pay monthly and we run the software on our servers. Source code is not included.",
  "If you leave, we export your data for you.",
  "Need something else? Ask us for a custom monthly plan."
];

export const servicesData: ServiceItem[] = [
  {
    id: "chatbox",
    title: "ChatBox — WhatsApp Business API & Instagram Team Inbox",
    shortName: "ChatBox",
    category: "whatsapp",
    categoryLabel: "WhatsApp Platform",
    tagline: "Official WhatsApp Business API and Instagram DMs in one shared inbox. Chatbot, campaigns and lead management for your whole team.",
    description: "ChatBox is a WhatsApp Business API and Instagram inbox for Indian businesses. Get your official WhatsApp API number with green tick verification help, bring Instagram DMs into the same inbox, send broadcast campaigns with approved templates, run a chatbot for common questions, and let your team share chats with notes and assignment. Plans go by team size, with no setup fee.",
    tags: ["WhatsApp Business API", "Instagram DM Inbox", "Shared Team Inbox", "WhatsApp Chatbot", "Bulk WhatsApp Broadcast", "Drip Campaigns", "WhatsApp Voice Calls", "Green Tick Verification"],
    image: "/showcase/chatbox-team-inbox.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/chatbox",
    previewMetric: { val: "WhatsApp + Instagram", label: "One inbox for your whole team" },
    features: [
      "Shared Team Inbox: Your team answers WhatsApp and Instagram chats from one place, with assignment and private notes",
      "Instagram DMs: Instagram messages land in the same inbox as WhatsApp, so nothing gets missed",
      "Chatbot & Auto-Replies: Answer common questions, send greetings and away messages without anyone typing",
      "Product Catalogue: Share your products inside the chat so customers can browse and ask",
      "Broadcast & Drip Campaigns: Send approved offers and follow-ups to opted-in customers on a schedule",
      "AI Chat Summaries: Read a long conversation in two lines before you reply",
      "Leads & Appointments: Track leads and book appointments straight from the chat (Pro)",
      "WhatsApp Voice Calls: Take and make WhatsApp calls on your business number (Pro)"
    ],
    deliverables: [
      "White-labeled client workspace deployed on high-speed cloud infrastructure",
      "Official Meta WhatsApp Cloud API connectivity & verified green-tick onboarding assistance",
      "Agent accounts setup with granular permissions and team segregation",
      "REST API access token for automated outbound alerts and CRM synchronization"
    ],
    techStack: ["Docker", "ChatBox Engine", "Node.js", "PostgreSQL", "Redis", "Meta Cloud API"],
    icon: "MessageSquare",
    logo: "/brand/chatbox-logo.webp",
    badge: "Most Popular",
    liveStatus: "🟢 Live Production Ready",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "Launch ChatBox Live Console",
    demoNote: "Production multi-tenant platform active at chat.wavesandwires.in",
    architectureNotes: "Messages are queued and delivered in the background, so a busy campaign never slows down your team's replies.",
    targetAudience: "D2C and e-commerce brands, real estate, education, healthcare, travel and service businesses that sell and support customers on WhatsApp.",
    plans: [
      {
        name: "Starter",
        setupFee: "Free",
        monthlyFee: "₹1,199 / mo",
        billing: { yearly: 1199, quarterly: 1499, monthly: 1799 },
        features: [
          "Up to 5 team members",
          "1 WhatsApp or Instagram channel",
          "Shared inbox with notes and assignment",
          "Chatbot and auto-replies",
          "Product catalogue in chat",
          "Support reply within 48 hours"
        ]
      },
      {
        name: "Growth",
        setupFee: "Free",
        monthlyFee: "₹1,499 / mo",
        billing: { yearly: 1499, quarterly: 1899, monthly: 2199 },
        recommended: true,
        features: [
          "Up to 7 team members",
          "Everything in Starter",
          "Multiple WhatsApp and Instagram channels",
          "AI chat summaries",
          "Drip campaigns",
          "Business configuration APIs"
        ]
      },
      {
        name: "Pro",
        setupFee: "Free",
        monthlyFee: "₹1,899 / mo",
        billing: { yearly: 1899, quarterly: 2199, monthly: 2399 },
        features: [
          "Up to 10 team members",
          "Everything in Growth",
          "WhatsApp voice calls",
          "Lead management",
          "Appointment management",
          "Advanced integrations",
          "Special days and holiday setup"
        ]
      }
    ],
    pricingNotes: [
      "More than 10 team members? We make a custom plan for you.",
      "Meta's WhatsApp conversation charges are paid at Meta's official rates.",
      "No setup fee on any plan."
    ]
  },
  {
    id: "chatsy",
    title: "ChatSy — WhatsApp Team Inbox & Employee Chat Monitoring",
    shortName: "ChatSy",
    category: "whatsapp",
    categoryLabel: "WhatsApp Team Inbox",
    tagline: "One inbox for your team's WhatsApp numbers and groups, with call logs and a manager view.",
    description: "ChatSy is WhatsApp monitoring software for business owners and sales managers. Each sales executive links their company phone with a QR scan, and you get one dashboard with every customer chat, call log, deleted message and group conversation across your team, so leads stop leaking and follow-ups stop getting missed.",
    tags: ["Employee WhatsApp Monitoring", "WhatsApp Team Monitor", "Sales Team Tracking", "Call Log Tracking", "Deleted Message Backup", "Multiple WhatsApp Numbers"],
    image: "/showcase/chatsy-dashboard.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/chatsy",
    previewMetric: { val: "175,630+ Messages", label: "Multi-Session Live Chat Stream" },
    features: [
      "Centralized Command Center: Boss views all employee chats across the company in a single web dashboard",
      "Shareable QR Link per Employee: Send http://domain/scan/emp_id to employees—they scan and connect in 10 seconds",
      "Department Filtering: Segregate chats by tags like 'Field Sales', 'Support', 'North Region', or 'Accounts'",
      "Live Message Ticker: Real-time streaming WebSocket feed of every inbound and outbound message",
      "Data Preservation: Deleted messages and sent media records stored securely in your private SQLite/Postgres DB",
      "Simple Plans: 5, 7 or 10 phones per plan at one monthly price, with no setup fee or per-message charges"
    ],
    deliverables: [
      "1-Click Ubuntu VPS Deployment with automated self-healing PM2 process supervisor",
      "Admin master credentials with role-based access isolation",
      "Shareable employee onboarding portal with auto-regenerating QR codes",
      "Automatic session reconnect handler resilient against phone battery drops"
    ],
    techStack: ["Node.js 22 LTS", "@whiskeysockets/baileys", "SQLite (WAL Mode)", "Socket.io", "Tailwind CSS"],
    icon: "Users",
    logo: "/brand/chatsy-logo.webp",
    badge: "High Security",
    liveStatus: "🟢 Production Tested",
    externalUrl: "https://chat.wavesandwires.in/team-chat/docs.html",
    externalUrlLabel: "View ChatSy Live Panel & Demo",
    demoNote: "1-Click automated deployment ready on Ubuntu 24.04 LTS",
    architectureNotes: "Ultra-efficient memory footprint (~180MB RAM per active Baileys session) with SQLite Write-Ahead Logging preventing lock contentions.",
    targetAudience: "Sales teams, real estate agencies, brokerages, education counsellors, distributors and any business whose staff sell to customers on company WhatsApp numbers.",
    plans: [
      {
        name: "Starter",
        setupFee: "Free",
        monthlyFee: "₹699 / mo",
        features: [
          "Track up to 5 employee phones",
          "Every chat and call log in one dashboard",
          "QR link to connect each employee phone",
          "Deleted message backup",
          "Department and team tags",
          "Media viewer"
        ]
      },
      {
        name: "Growth",
        setupFee: "Free",
        monthlyFee: "₹899 / mo",
        recommended: true,
        features: [
          "Track up to 7 employee phones",
          "Every chat and call log in one dashboard",
          "QR link to connect each employee phone",
          "Deleted message backup",
          "Department and team tags",
          "Media viewer"
        ]
      },
      {
        name: "Pro",
        setupFee: "Free",
        monthlyFee: "₹1,199 / mo",
        features: [
          "Track up to 10 employee phones",
          "Every chat and call log in one dashboard",
          "QR link to connect each employee phone",
          "Deleted message backup",
          "Department and team tags",
          "Media viewer"
        ]
      }
    ],
    pricingNotes: [
      "Every plan has every ChatSy feature. Plans differ only by the number of phones.",
      "Need more phones? Add one for ₹149/mo each, or ask us for a custom plan with unlimited phones.",
      "No setup fee on any plan."
    ]
  },
  {
    id: "vendorflow",
    title: "VendorFlow — WhatsApp Inventory & Vendor Stock Management Bot",
    shortName: "VendorFlow",
    category: "bot",
    categoryLabel: "WhatsApp Inventory Automation",
    tagline: "WhatsApp inventory automation for wholesalers and multi-vendor businesses. Vendors send stock and price lists in chat, your catalog updates itself.",
    description: "VendorFlow is a WhatsApp bot for vendor and supplier stock management. Vendors post stock, rates and discounts in their WhatsApp group the way they already do, or drop an Excel price list. VendorFlow reads it, updates your inventory and website, marks items sold the moment a vendor says so, and sends vendors their ledger statements on WhatsApp. It runs the live Numberwale.com vendor network every day.",
    tags: ["WhatsApp Inventory Management", "Vendor Stock Management", "Supplier Price List Automation", "Bulk Excel Upload", "Multi-Vendor Inventory", "Vendor Ledger on WhatsApp"],
    image: "/showcase/vendorflow-command-hub.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/vendorflow",
    previewMetric: { val: "108+ Active Groups", label: "1,010 Sold · 2,580 Added Live" },
    features: [
      "Natural Language Parsing: Vendors write '9820011111 - 2500 RTP Less 10%' — bot reads the price, port and discount",
      "Bulk Excel & CSV Ingestion: Vendors drop spreadsheets into WhatsApp with caption 'Less 15%' and entire catalog updates",
      "Instant 'Mark Sold': Typing 'Sold 98200XXXXX' instantly marks the item sold across all portals to prevent double booking",
      "Automated PDF Ledger Statements: Vendors can request account statements directly on WhatsApp and receive instant PDF balance sheets",
      "Multi-Brand Tags: Keep hundreds of suppliers and brands apart with simple group tags",
      "AI Reading: Understands messy Hinglish, short forms and informal supplier messages"
    ],
    deliverables: [
      "Configured VendorFlow WhatsApp Gateway integrated with your database API",
      "Automated vendor verification & registration workflow",
      "Excel ingestion templates & vendor instructions manual (PDF & Hindi/English guide)",
      "Daily automated sync reporting for your warehouse or inventory manager"
    ],
    techStack: ["Node.js", "Baileys", "Groq AI (LLaMA-3)", "MongoDB / PostgreSQL", "ExcelJS", "PDFKit"],
    icon: "Workflow",
    logo: "/brand/vendorflow-logo.webp",
    badge: "TechWale Native",
    liveStatus: "🟢 Production Proven",
    externalUrl: "https://chat.wavesandwires.in/team-chat/docs.html",
    externalUrlLabel: "Inspect VendorFlow API & Specs",
    demoNote: "Powers the live Numberwale.com vendor network processing thousands of numbers daily.",
    architectureNotes: "Dual-layer extraction: a fast rule-based parser handles standard formats in milliseconds; a Groq AI fallback handles unformatted text.",
    targetAudience: "Wholesalers, distributors, multi-vendor marketplaces, electronics and hardware suppliers, and any business that gets stock and rates from many vendors on WhatsApp.",
    plans: [
      {
        name: "Starter",
        setupFee: "Free",
        monthlyFee: "₹1,999 / mo",
        billing: { yearly: 1999, quarterly: 2299, monthly: 2499 },
        features: [
          "Up to 30 vendor catalogues",
          "Stock and rate updates from chat",
          "'Mark sold' and delete commands",
          "Stock and balance enquiries on chat",
          "Understands Hinglish and short forms"
        ]
      },
      {
        name: "Growth",
        setupFee: "Free",
        monthlyFee: "₹2,499 / mo",
        billing: { yearly: 2499, quarterly: 2799, monthly: 2999 },
        recommended: true,
        features: [
          "Up to 50 vendor catalogues",
          "Everything in Starter",
          "Excel and CSV price list upload",
          "Caption discounts ('Less 15%')",
          "AI reading of messy messages",
          "Margin and commission rules"
        ]
      },
      {
        name: "Pro",
        setupFee: "Free",
        monthlyFee: "₹2,999 / mo",
        billing: { yearly: 2999, quarterly: 3299, monthly: 3499 },
        features: [
          "Up to 100 vendor catalogues",
          "Everything in Growth",
          "PDF ledger statements on WhatsApp",
          "Sync with your website, CRM or database",
          "Multi-brand tags",
          "Priority support"
        ]
      }
    ],
    pricingNotes: [
      "More than 100 vendor catalogues? Talk to us for an unlimited plan.",
      "No setup fee on any plan."
    ]
  },
  {
    id: "crm-erp",
    title: "Business CRM — Lead Management CRM with GST Billing & ERP",
    shortName: "Business CRM",
    category: "crm",
    categoryLabel: "CRM & GST Billing",
    tagline: "Lead se lekar GST bill tak, ek hi jagah. Leads, orders, payments and GST billing in one CRM built for Indian businesses.",
    description: "A lead management CRM with GST billing for Indian businesses. Leads from your website and JustDial are assigned to staff automatically, with reminders so no follow-up is missed. Orders, payments and GST invoices sit in the same dashboard, your CA gets their own login, and your data is backed up every day.",
    tags: ["Lead Management CRM", "GST Billing Software", "Lead Auto-Assignment", "JustDial Leads", "CA Login", "WhatsApp Integration"],
    image: "/showcase/crm-admin-command-center.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/crm-erp",
    previewMetric: { val: "GST-ready", label: "Leads, orders and GST bills" },
    features: [
      "Lead Management: Leads are auto-assigned, reshuffled when untouched, and followed up with reminders",
      "Lead Sources: Website forms and JustDial leads come straight into the CRM",
      "Orders & Payments: Every order and payment recorded against the customer",
      "GST Billing: GST invoices made from the order, with a separate login for your CA",
      "WhatsApp & Ad Reports: Gallabox WhatsApp integration and ad campaign reports (Sales + Billing)",
      "Vendors & Online Payments: Vendor accounts, commissions, Razorpay/PhonePe and website orders (Complete)"
    ],
    deliverables: [
      "A cloud CRM with your business name and logo",
      "Your products, tax rates, lead sources and staff permissions set up for you",
      "Data migration and staff training",
      "Go-live with 7 days of monitoring",
      "Server hosting and daily backups"
    ],
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Node.js / Express", "MongoDB / Supabase", "shadcn/ui"],
    icon: "Database",
    badge: "Enterprise Ready",
    liveStatus: "🟢 Production Grade",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "View Live Admin Dashboard Demo",
    demoNote: "Runs daily sales, GST invoicing and vendor payouts on the live Numberwale.com admin panel.",
    architectureNotes: "Invoice numbers come from a single locked counter, so two staff billing at once never get the same number.",
    targetAudience: "Traders, distributors, dealers, agencies and service businesses whose leads live on WhatsApp and whose billing still lives in Excel.",
    plans: [
      {
        name: "Lead",
        setupFee: "Setup quoted after demo",
        monthlyFee: "₹999 / mo",
        features: [
          "Lead auto-assignment, reshuffling and reminders",
          "Lead status, source and staff permissions",
          "Dashboard and lead reports",
          "Website form and JustDial leads",
          "Orders, payments and GST billing",
          "CA login",
          "Server hosting and daily backup"
        ]
      },
      {
        name: "Sales + Billing",
        setupFee: "Setup quoted after demo",
        monthlyFee: "₹1,499 / mo",
        recommended: true,
        features: [
          "Everything in Lead",
          "Gallabox WhatsApp integration",
          "Ad campaign reports"
        ]
      },
      {
        name: "Complete",
        setupFee: "Setup quoted after demo",
        monthlyFee: "₹1,999 / mo",
        features: [
          "Everything in Sales + Billing",
          "Vendor accounts and commissions",
          "Razorpay and PhonePe payments",
          "Website orders"
        ]
      }
    ],
    pricingNotes: [
      "Extra users: ₹999 per 2 users per month.",
      "Prices exclude 18% GST.",
      "Annual agreement. Pay the year in advance and get one month free. Quarterly billing is 10% higher.",
      "Setup fee is paid 50% at the start and 50% at go-live."
    ]
  },
  {
    id: "storefront",
    title: "High-Performance Website & E-Commerce Portal",
    shortName: "WebCraft",
    category: "web",
    categoryLabel: "Web & E-Commerce",
    tagline: "Sub-second React customer portal with real-time inventory search, smart filters & instant checkout.",
    description: "Built using the modern architecture behind Numberwale.com. Deliver a lightning-fast customer browsing experience with instant search, deep catalog filters, dynamic cart, Razorpay / PhonePe payment gateway, and automated WhatsApp order alerts.",
    tags: ["React 19 Storefront", "Sub-Second Search", "E-Commerce", "Razorpay / PhonePe", "SEO & Meta Optimization"],
    image: "/showcase/websites-ecommerce-storefront.webp",
    mockupType: "browser",
    previewSubtitle: "www.numberwale.com / storefront",
    previewMetric: { val: "< 50ms", label: "Ultra-Fast Live Catalog Search" },
    features: [
      "Sub-Second Search & Filtering: Instant live search across tens of thousands of catalog items with zero lag",
      "Dynamic Product Catalog: Admin-controlled categories, banner promotions, and real-time stock sync",
      "Frictionless Payment Flow: Integrated with Razorpay, PhonePe, UPI, credit/debit cards, and NetBanking",
      "Automated WhatsApp Notifications: Customer receives order confirmation and dispatch updates on WhatsApp",
      "Mobile-First Responsive Layout: Pixel-perfect UI engineered for maximum conversion on modern smartphones",
      "Built-in SEO & OpenGraph: Auto-generated dynamic meta tags for social media sharing and Google search indexing"
    ],
    deliverables: [
      "Custom responsive web application deployed on high-speed CDN edge servers (Vercel / Netlify / VPS)",
      "Domain configuration, SSL security certificate, and DNS setup",
      "Admin panel integration for live product catalog management",
      "Payment gateway credentials verification and testing"
    ],
    techStack: ["React 19 / Vite", "Tailwind CSS", "Node.js", "Razorpay / PhonePe SDK", "Vercel / Cloudflare"],
    icon: "Globe",
    badge: "Sub-Second Speed",
    liveStatus: "🟢 Live at Scale",
    externalUrl: "https://numberwale.com",
    externalUrlLabel: "Visit Live Numberwale Storefront",
    demoNote: "Live benchmark: Handles thousands of concurrent buyers with real-time numerology filtering.",
    architectureNotes: "Static edge rendering with client-side indexing delivers sub-50ms search latency across 50,000+ items.",
    targetAudience: "D2C brands, VIP number brokers, catalog retailers, wholesalers, and modern service businesses.",
    plans: managedPlans,
    pricingNotes: managedNotes
  },
  {
    id: "ai-customer-bot",
    title: "Vani AI — WhatsApp AI Sales Bot & Chatbot",
    shortName: "Vani AI",
    category: "bot",
    categoryLabel: "AI Sales Bot",
    tagline: "An AI sales assistant on your WhatsApp. Answers customers from your catalogue and offers, day and night, and passes hot leads to your team.",
    description: "Vani AI is a WhatsApp AI chatbot for Indian businesses. Upload your catalogue and business details, and Vani answers customer questions, searches products and shares offers in Hindi, Hinglish or English. When a chat needs a person, it forwards it to your team and creates a lead in your CRM. Your team can pause Vani any time and reply themselves.",
    tags: ["WhatsApp AI Chatbot", "AI Sales Bot", "Catalogue Search", "Lead Capture", "Hinglish AI", "Human Handoff"],
    image: "/showcase/whatsapp-vendor-bot.webp",
    mockupType: "phone",
    previewSubtitle: "24/7 Conversational AI Assistant",
    previewMetric: { val: "24/7", label: "Answers customers any time" },
    features: [
      "Answers from Your Business: Replies using your business details, offers and catalogue",
      "Catalogue Search: Customers ask for a product and Vani finds it with the price",
      "Team Control: Pause Vani, turn it on or off, or whitelist numbers it should not reply to",
      "Agent Forwarding: Hands the chat to your team when a customer needs a person (Growth)",
      "CRM Leads: Creates a lead in your CRM and recognises existing customers (Growth)",
      "Hindi, Hinglish & English: Talks the way your customers write"
    ],
    deliverables: [
      "Vani connected to your WhatsApp number",
      "Your catalogue and business details loaded",
      "Office timings, holidays and reply rules set up",
      "A usage view showing AI credits used"
    ],
    techStack: ["Groq / LLaMA-3", "OpenAI Fallback", "Node.js", "Meta Cloud API", "Vector Embeddings"],
    icon: "Bot",
    badge: "AI Powered",
    liveStatus: "🟢 Next-Gen AI",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "Test Live AI Bot Interactive Demo",
    demoNote: "Understands Hinglish and informal customer messages.",
    architectureNotes: "Common questions are answered from saved replies; everything else goes to the AI model, which uses AI credits.",
    targetAudience: "Shops, D2C brands and service businesses that get many repeat questions on WhatsApp and want quick replies at any hour.",
    plans: [
      {
        name: "Starter",
        setupFee: "Free",
        monthlyFee: "₹1,299 / mo",
        billing: { yearly: 1299, quarterly: 1499, monthly: 1799 },
        extra: "+ ₹200/mo for 2,000 AI credits",
        features: [
          "AI chat using your business details and offers",
          "Catalogue upload or feed, with product search",
          "WhatsApp connection",
          "Pause, on/off and whitelist for your team",
          "AI credits and usage view"
        ]
      },
      {
        name: "Growth",
        setupFee: "Free",
        monthlyFee: "₹1,799 / mo",
        billing: { yearly: 1799, quarterly: 1999, monthly: 2299 },
        recommended: true,
        extra: "+ ₹500/mo for 5,000 AI credits",
        features: [
          "Everything in Starter",
          "Forwards chats to your team",
          "Creates leads in your CRM",
          "Recognises existing customers",
          "Office timings and holidays",
          "Chat history"
        ]
      },
      {
        name: "Pro",
        setupFee: "Free",
        monthlyFee: "₹2,299 / mo",
        billing: { yearly: 2299, quarterly: 2499, monthly: 2799 },
        extra: "+ ₹1,000/mo for 10,000 AI credits",
        features: [
          "Everything in Growth",
          "Live products from your TechWale store",
          "Related products and coupons",
          "Order status on chat"
        ]
      }
    ],
    pricingNotes: [
      "AI credits are charged separately from the plan, as shown under each price.",
      "Custom plan: industry rules, custom lead pipelines and integrations. Talk to us.",
      "No setup fee on any plan."
    ]
  },
  {
    id: "browser-extension",
    title: "Multi-Store Chrome Scraper & Automation Extension",
    shortName: "PriceChecker",
    category: "tool",
    categoryLabel: "Workflow Tools",
    tagline: "Live price comparison scraper across Amazon, Flipkart & Croma with automated form filling.",
    description: "Custom Google Chrome extensions built on modern Manifest V3 architecture. Extracts competitor prices in real time, automates repetitive CRM data entry, and integrates sovereign dealer portals directly inside your browser.",
    tags: ["Chrome Extension V3", "Multi-Store Price Scraper", "Amazon Flipkart Croma", "Browser Automation", "Web Scraping"],
    image: "/showcase/browser-extension-price-checker.webp",
    mockupType: "browser",
    previewSubtitle: "Chrome Extension Manifest V3 / live-price-scraper",
    previewMetric: { val: "3+ Marketplaces", label: "Live Simultaneous Price Scrape" },
    features: [
      "Multi-Platform Price Scraping: Automatically detects and compares prices on Amazon, Flipkart, Croma in real time",
      "Manifest V3 Compliance: Modern, battery-friendly service worker architecture approved for Chrome Web Store",
      "1-Click Data Capture: Pull product titles, live pricing, stock availability, and specs straight into your database",
      "Automated Form Pre-fill: Speeds up dealer ordering and bulk portal submissions by 80%",
      "Custom Brand Integration: Injects your company's internal lookup tools directly on any external supplier portal"
    ],
    deliverables: [
      "Custom packaged Chrome Extension (.crx and unpacked development bundle)",
      "Chrome Web Store publication assistance and private enterprise distribution setup",
      "Backend REST API endpoints for persistent scraped data synchronization",
      "Step-by-step developer documentation and employee setup video guide"
    ],
    techStack: ["Chrome Extension V3", "JavaScript / TypeScript", "Web APIs", "Node.js Backend", "Cheerio"],
    icon: "Zap",
    badge: "Automation Tool",
    liveStatus: "🟢 Production Ready",
    externalUrl: "https://chat.wavesandwires.in/team-chat/docs.html",
    externalUrlLabel: "View Extension Docs & Demo",
    demoNote: "Active internal tool used for instant multi-store competitive pricing lookups.",
    architectureNotes: "Client-side DOM parser running securely in sandboxed content scripts with encrypted background token exchange.",
    targetAudience: "E-commerce retailers, deal brokers, sourcing agents, and operations teams handling repetitive web tasks.",
    plans: [
      {
        name: "Basic Scraper",
        setupFee: "₹4,999",
        monthlyFee: "₹499 / mo",
        features: [
          "Single Store Price Extraction",
          "Manifest V3 Packed Extension",
          "1-Click Copy Data to Clipboard",
          "Standard Installation Guide",
          "Up to 5 User Installs"
        ]
      },
      {
        name: "Pro Multi-Store",
        setupFee: "₹9,999",
        monthlyFee: "₹999 / mo",
        recommended: true,
        features: [
          "Multi-Store Comparison (Amazon, Flipkart, etc.)",
          "Direct Database / CRM Sync Webhook",
          "Automated Competitor Price Drop Alerts",
          "Custom UI Overlay on Target Websites",
          "Unlimited Team Browser Installs"
        ]
      }
    ]
  }
];
