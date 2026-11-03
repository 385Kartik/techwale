export interface PricingTier {
  name: string;
  setupFee: string;
  monthlyFee: string;
  periodLabel?: string;
  recommended?: boolean;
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
  architectureNotes: string;
  targetAudience: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "waveconnect",
    title: "WaveConnect — WhatsApp Shared Team Inbox",
    shortName: "WaveConnect",
    category: "whatsapp",
    categoryLabel: "WhatsApp Platform",
    tagline: "Sovereign multi-agent platform. One WhatsApp number handled by your entire sales & support team.",
    description: "Enterprise multi-agent WhatsApp inbox built on high-performance multi-tenant infrastructure. Let multiple staff members chat simultaneously from one official WhatsApp number, assign incoming leads, leave internal private notes, and sync contacts directly with your CRM.",
    tags: ["Shared Team Inbox", "Multi-Agent WhatsApp", "Lead Auto-Assignment", "Collision Prevention", "Official Meta Cloud API"],
    image: "/showcase/waveconnect-team-inbox.jpg",
    mockupType: "browser",
    previewSubtitle: "chat.wavesandwires.in / live-team-inbox",
    previewMetric: { val: "50+ Agents", label: "Simultaneous Multi-User Chat" },
    features: [
      "Multi-Agent Support: Multiple team members operate from a single official WhatsApp number",
      "Internal Private Notes: Staff can coordinate inside customer tickets without the customer seeing notes",
      "Collision Prevention: Live indicators show when a colleague is already typing a response",
      "Automated Routing & Assignment: Direct round-robin or department-based lead routing (Sales, Support)",
      "Bulk Broadcast Campaigns: Send personalized WhatsApp updates and offers with official opt-in templates",
      "Instant CRM Webhooks: Automatically push new WhatsApp conversations and contact details to your database"
    ],
    deliverables: [
      "White-labeled client workspace deployed on high-speed cloud infrastructure",
      "Official Meta WhatsApp Cloud API connectivity & verified green-tick onboarding assistance",
      "Agent accounts setup with granular permissions and team segregation",
      "REST API access token for automated outbound alerts and CRM synchronization"
    ],
    techStack: ["Docker", "WaveConnect Engine", "Node.js", "PostgreSQL", "Redis", "Meta Cloud API"],
    icon: "MessageSquare",
    logo: "/brand/waveconnect-logo.png",
    badge: "Most Popular",
    liveStatus: "🟢 Live Production Ready",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "Launch WaveConnect Live Console",
    demoNote: "Production multi-tenant platform active at chat.wavesandwires.in",
    architectureNotes: "Containerized Rails engine with asynchronous Sidekiq message queues and Redis pub/sub for sub-50ms message delivery.",
    targetAudience: "Sales teams, customer support departments, retail stores, and service companies handling 50+ inquiries daily.",
    plans: [
      {
        name: "Basic",
        setupFee: "₹1,499",
        monthlyFee: "₹699 / mo",
        features: [
          "Up to 2 Active Support Agents",
          "Single Unified WhatsApp Inbox",
          "Canned Quick Replies & Templates",
          "Contact Labeling & Tagging",
          "Standard Community Support"
        ]
      },
      {
        name: "Plus",
        setupFee: "₹2,499",
        monthlyFee: "₹1,299 / mo",
        recommended: true,
        features: [
          "Up to 5 Active Support Agents",
          "Auto-Assignment & Round Robin",
          "Internal Team Collaboration Notes",
          "Real-time Lead Webhook to CRM",
          "Basic Analytics & Agent Performance Reports"
        ]
      },
      {
        name: "Pro",
        setupFee: "₹4,499",
        monthlyFee: "₹2,199 / mo",
        features: [
          "Up to 15 Active Support Agents",
          "Unlimited Department Inboxes",
          "Custom Broadcast Campaign Engine",
          "Full REST API Access for Custom Integrations",
          "Dedicated Priority Technical Manager"
        ]
      }
    ]
  },
  {
    id: "teamwa",
    title: "TeamWA Panel — Centralized WhatsApp & Call Monitoring Hub",
    shortName: "TeamWA Panel",
    category: "whatsapp",
    categoryLabel: "Employee Oversight",
    tagline: "Track and audit every employee's sales conversations across all office phones in one unified screen.",
    description: "A centralized command dashboard for business owners. Every sales executive links their office phone via a dedicated QR link, and management gets a real-time global feed of all client chats, sent proposals, deleted messages, and deals closing on ground.",
    tags: ["TeamWA Panel", "Employee Monitoring", "Multi-Session Baileys", "Audit Dashboard", "Sales Ticker", "Anti-Leak Security"],
    image: "/showcase/teamwa-panel.png",
    mockupType: "browser",
    previewSubtitle: "teamwa.wavesandwires.in / multi-session-live",
    previewMetric: { val: "175,630+ Messages", label: "Multi-Session Live Chat Stream" },
    features: [
      "Centralized Command Center: Boss views all employee chats across the company in a single web dashboard",
      "Shareable QR Link per Employee: Send http://domain/scan/emp_id to employees—they scan and connect in 10 seconds",
      "Department Filtering: Segregate chats by tags like 'Field Sales', 'Support', 'North Region', or 'Accounts'",
      "Live Message Ticker: Real-time streaming WebSocket feed of every inbound and outbound message",
      "Data Preservation: Deleted messages and sent media records stored securely in your private SQLite/Postgres DB",
      "Zero Per-Seat License: Connect all office phones at flat monthly costs without per-phone penalties"
    ],
    deliverables: [
      "1-Click Ubuntu VPS Deployment with automated self-healing PM2 process supervisor",
      "Admin master credentials with role-based access isolation",
      "Shareable employee onboarding portal with auto-regenerating QR codes",
      "Automatic session reconnect handler resilient against phone battery drops"
    ],
    techStack: ["Node.js 22 LTS", "@whiskeysockets/baileys", "SQLite (WAL Mode)", "Socket.io", "Tailwind CSS"],
    icon: "Users",
    logo: "/brand/teamwa-logo.png",
    badge: "High Security",
    liveStatus: "🟢 Production Tested",
    externalUrl: "https://chat.wavesandwires.in/team-chat/docs.html",
    externalUrlLabel: "View TeamWA Live Panel & Demo",
    demoNote: "1-Click automated deployment ready on Ubuntu 24.04 LTS",
    architectureNotes: "Ultra-efficient memory footprint (~180MB RAM per active Baileys session) with SQLite Write-Ahead Logging preventing lock contentions.",
    targetAudience: "Brokerages, real estate agencies, trading desks, sales teams, and businesses safeguarding client relationships.",
    plans: [
      {
        name: "Basic",
        setupFee: "₹1,999",
        monthlyFee: "₹799 / mo",
        features: [
          "Track up to 2 Employee Phones (~₹400/phone)",
          "Unified WhatsApp Web Style Viewer",
          "Shareable Employee QR Scan Links",
          "Live Message Stream Feed",
          "7-Day Message History Retention"
        ]
      },
      {
        name: "Plus",
        setupFee: "₹3,499",
        monthlyFee: "₹1,799 / mo",
        recommended: true,
        features: [
          "Track up to 6 Employee Phones (~₹300/phone)",
          "Department & Team Tagging",
          "Media & Image Attachment Viewer",
          "Keyword Alerts ('payment', 'discount', 'deal')",
          "30-Day Encrypted Chat History"
        ]
      },
      {
        name: "Pro",
        setupFee: "₹5,999",
        monthlyFee: "₹3,499 / mo",
        features: [
          "Track up to 15 Employee Phones (~₹233/phone)",
          "Unlimited Chat History Archival",
          "One-Click Chat Export to PDF / Excel",
          "CRM Webhook Auto-Sync for Client Records",
          "Priority Re-Session Recovery & SLA Support"
        ]
      }
    ]
  },
  {
    id: "vendorflow",
    title: "VendorFlow Gateway — WhatsApp Stock & Vendor Automation",
    shortName: "VendorFlow",
    category: "bot",
    categoryLabel: "Vendor Automation",
    tagline: "Vendors upload stock & mark sold directly via WhatsApp chat or Excel. Zero manual data entry.",
    description: "The engine that powers Numberwale's multi-vendor supply chain. Vendors simply text numbers, discounts, and port types into their WhatsApp group, or upload an Excel file. The neural AI parser automatically standardizes the inventory and syncs your database instantly.",
    tags: ["Vendor WhatsApp Bot", "Automated Inventory Ingestion", "Excel Bulk Upload", "PDF Ledger Statements", "Groq AI Parsing"],
    image: "/showcase/vendorflow-command-hub.jpg",
    mockupType: "browser",
    previewSubtitle: "vendorflow.numberwale.com / enterprise-hub",
    previewMetric: { val: "108+ Active Groups", label: "1,010 Sold · 2,580 Added Live" },
    features: [
      "Natural Language Parsing: Vendors write '9820011111 - 2500 RTP Less 10%' — bot parses price, port, and discount flawlessly",
      "Bulk Excel & CSV Ingestion: Vendors drop spreadsheets into WhatsApp with caption 'Less 15%' and entire catalog updates",
      "Instant 'Mark Sold': Typing 'Sold 98200XXXXX' instantly marks the item sold across all portals to prevent double booking",
      "Automated PDF Ledger Statements: Vendors can request account statements directly on WhatsApp and receive instant PDF balance sheets",
      "Multi-Brand Isolation: Automate hundreds of suppliers using structured group tags VendorName(brandTag) email",
      "Groq & LLaMA AI Engine: Fallback neural classifier understands messy Hinglish, abbreviations, and informal supplier texts"
    ],
    deliverables: [
      "Configured VendorFlow WhatsApp Gateway integrated with your database API",
      "Automated vendor verification & registration workflow",
      "Excel ingestion templates & vendor instructions manual (PDF & Hindi/English guide)",
      "Daily automated sync reporting for your warehouse or inventory manager"
    ],
    techStack: ["Node.js", "Baileys", "Groq AI (LLaMA-3)", "MongoDB / PostgreSQL", "ExcelJS", "PDFKit"],
    icon: "Workflow",
    badge: "Numberwale Native",
    liveStatus: "🟢 Production Proven",
    externalUrl: "https://chat.wavesandwires.in/team-chat/docs.html",
    externalUrlLabel: "Inspect VendorFlow API & Specs",
    demoNote: "Powers the live Numberwale.com vendor network processing thousands of numbers daily.",
    architectureNotes: "Dual-layer extraction: High-speed Regex engine handles standard formats at 0ms latency; Groq AI neural fallback handles unformatted text.",
    targetAudience: "Wholesalers, distributors, mobile number brokers, hardware suppliers, and multi-vendor marketplaces.",
    plans: [
      {
        name: "Basic",
        setupFee: "₹1,999",
        monthlyFee: "₹1,499 / mo",
        features: [
          "Chat & Text Stock Ingestion",
          "Automated 'Mark Sold' / Delete Commands",
          "Balance & Inventory Inquiries via Chat",
          "High-Speed Regex Parsing Engine",
          "Up to 10 Active Vendor Groups"
        ]
      },
      {
        name: "Standard",
        setupFee: "₹3,499",
        monthlyFee: "₹1,999 / mo",
        recommended: true,
        features: [
          "Everything in Basic Plan",
          "Bulk Excel (.xlsx, .xls) & CSV Upload",
          "Global Caption Discounts ('Less 15% RTP')",
          "Groq Neural AI Fallback for messy messages",
          "Up to 35 Active Vendor Groups"
        ]
      },
      {
        name: "Pro Suite",
        setupFee: "₹4,999",
        monthlyFee: "₹2,499 / mo",
        features: [
          "Everything in Standard Plan",
          "Automated PDF Ledger & Statement Generation",
          "Full CRM Webhook & Real-Time DB Sync",
          "Unlimited Vendor Groups & Multi-Brand Tags",
          "Priority Dispatch Queue & Dedicated SLA"
        ]
      }
    ]
  },
  {
    id: "crm-erp",
    title: "Business CRM & Enterprise Admin ERP",
    shortName: "Business CRM",
    category: "crm",
    categoryLabel: "Core Operations",
    tagline: "From lightweight lead management to complete enterprise ERP with GST, TDS, and financial workflows.",
    description: "Tailor-made management dashboards engineered for commercial operations. Choose between the fast, clean Waves & Wires lead CRM or the battle-hardened Numberwale ERP equipped with sequential GST invoicing, TDS calculation, credit notes, and automated commission reconciliation.",
    tags: ["Custom CRM", "Numberwale ERP", "GST Invoicing", "TDS Calculation", "Vendor Settlements", "Role-Based RBAC"],
    image: "/showcase/crm-admin-command-center.jpg",
    mockupType: "browser",
    previewSubtitle: "admin.numberwale.com / core-erp",
    previewMetric: { val: "100% Tax Compliant", label: "Automated GST, TDS & Invoices" },
    features: [
      "Custom Lead Pipeline: Track inquiries from initial WhatsApp touchpoint to closed deal",
      "Sequential GST Invoicing: Strict compliant tax documents generated via automated financial calculators",
      "TDS & Margin Logic: Auto-calculates tax deductions, vendor payouts, and net profit per transaction",
      "Credit Notes & Adjustments: Atomic balance adjustments protecting accounting integrity",
      "Role-Based Access Control (RBAC): Separate logins for SuperAdmin, Sales Executive, Accounts, and Logistics",
      "Deep Analytics & Audit Logs: Complete history of every inventory change, price shift, and order status transition"
    ],
    deliverables: [
      "Secure cloud-hosted React CRM interface customized with your business branding",
      "Database setup with automated daily backups and zero data loss architecture",
      "Staff user management and onboarding tutorial walkthrough",
      "Excel and PDF export capabilities across all leads, orders, and financial summaries"
    ],
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Node.js / Express", "MongoDB / Supabase", "shadcn/ui"],
    icon: "Database",
    badge: "Enterprise Ready",
    liveStatus: "🟢 Production Grade",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "View Live Admin Dashboard Demo",
    demoNote: "Proven architecture handling complex telecom and distribution financials with 100% tax accuracy.",
    architectureNotes: "Strict pre-save hooks and atomic MongoDB/PostgreSQL updates ensure zero rounding errors on currency and taxes.",
    targetAudience: "Trading firms, high-ticket dealerships, agencies, and businesses outgrowing messy Excel sheets.",
    plans: [
      {
        name: "Basic CRM (WW Style)",
        setupFee: "₹4,999",
        monthlyFee: "₹799 / mo",
        features: [
          "Lightweight React + Supabase Dashboard",
          "Lead Management & Customer Directory",
          "Order Status Pipeline (New, In-Progress, Closed)",
          "1-Click Export to Excel",
          "Up to 3 Staff Accounts Included"
        ]
      },
      {
        name: "Plus CRM (Operations)",
        setupFee: "₹14,999",
        monthlyFee: "₹1,799 / mo",
        recommended: true,
        features: [
          "Complete Sales & Inventory Management",
          "Role-Based Staff Permissions (Admin / Sales)",
          "GST Ready Invoicing & Receipt Generator",
          "Automated Lead Assignment & WhatsApp Alerts",
          "Up to 10 Staff Accounts Included"
        ]
      },
      {
        name: "Pro ERP (Numberwale Style)",
        setupFee: "₹24,999",
        monthlyFee: "₹2,999 / mo",
        features: [
          "Full Enterprise Financial & Inventory Engine",
          "Automated TDS, GST & Vendor Settlement Engine",
          "Credit Notes & Adjustment Ledger",
          "Advanced Analytics & Executive Performance Reports",
          "Unlimited Staff Accounts & Full Sovereign DB Setup"
        ]
      }
    ]
  },
  {
    id: "storefront",
    title: "High-Performance Website & E-Commerce Portal",
    shortName: "Storefront Web",
    category: "web",
    categoryLabel: "Web & E-Commerce",
    tagline: "Sub-second React customer portal with real-time inventory search, smart filters & instant checkout.",
    description: "Built using the modern architecture behind Numberwale.com. Deliver a lightning-fast customer browsing experience with instant search, deep catalog filters, dynamic cart, Razorpay / PhonePe payment gateway, and automated WhatsApp order alerts.",
    tags: ["React 19 Storefront", "Sub-Second Search", "E-Commerce", "Razorpay / PhonePe", "SEO & Meta Optimization"],
    image: "/showcase/websites-ecommerce-storefront.png",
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
    plans: [
      {
        name: "Basic Storefront",
        setupFee: "₹6,999",
        monthlyFee: "₹2,999 / yr",
        periodLabel: "/year",
        features: [
          "5-Page Fast Business Showcase & Catalog",
          "Direct WhatsApp 'Enquire / Order' Button",
          "Mobile Responsive Layout & Dark/Light Styling",
          "High-Speed Cloud Hosting & Free SSL Certificate",
          "Yearly Domain & Server Maintenance Included"
        ]
      },
      {
        name: "Pro E-Commerce",
        setupFee: "₹14,999",
        monthlyFee: "₹999 / mo",
        recommended: true,
        features: [
          "Full E-Commerce Portal (Cart, Live Inventory Search)",
          "Razorpay & PhonePe Gateway Integration (UPI/Cards)",
          "Automated DB Stock Sync & Admin Catalog CRUD",
          "Automated WhatsApp Transaction Receipts",
          "Continuous DevOps Updates, CDN Edge Hosting & SSL"
        ]
      }
    ]
  },
  {
    id: "ai-customer-bot",
    title: "Customer AI WhatsApp Assistant",
    shortName: "AI Sales Bot",
    category: "bot",
    categoryLabel: "AI Customer Agent",
    tagline: "24/7 conversational sales bot. Deflects repetitive questions, recommends products, and books qualified leads.",
    description: "An autonomous AI sales agent operating round the clock on your business WhatsApp. Trained on your exact product pricing, catalog details, and FAQs, it answers customer questions, recommends best-fitting solutions, and hands over hot leads directly to your human sales reps.",
    tags: ["24/7 AI Bot", "Autonomous Sales", "Groq / OpenAI", "Product Recommendations", "Lead Capture"],
    image: "/showcase/whatsapp-vendor-bot.jpg",
    mockupType: "phone",
    previewSubtitle: "24/7 Conversational AI Assistant",
    previewMetric: { val: "24/7 Active", label: "Zero Wait Time Customer Deflection" },
    features: [
      "24/7 Instant Responses: Zero customer wait time, answering leads in under 2 seconds even at 3:00 AM",
      "Catalog Intelligence: Searches your live database to recommend relevant products with exact prices",
      "Interactive Button Menus: Guided conversation paths for pricing, booking consultations, or tracking orders",
      "Seamless Human Handoff: Escalates complex deals to your live sales agents with complete conversation history",
      "CRM Lead Auto-Sync: Name, phone number, and buyer intent automatically pushed into your sales CRM",
      "Multilingual Support: Speaks fluent Hindi, Hinglish, and English naturally without robotic friction"
    ],
    deliverables: [
      "Custom AI Assistant trained on your company FAQs, product catalogs, and sales objection playbooks",
      "Meta Cloud API or Baileys engine setup tailored to your messaging volume",
      "Live operator takeover dashboard for your sales team",
      "Weekly automated analytics on conversation volumes and top customer inquiries"
    ],
    techStack: ["Groq / LLaMA-3", "OpenAI Fallback", "Node.js", "Meta Cloud API", "Vector Embeddings"],
    icon: "Bot",
    badge: "AI Powered",
    liveStatus: "🟢 Next-Gen AI",
    externalUrl: "https://chat.wavesandwires.in",
    externalUrlLabel: "Test Live AI Bot Interactive Demo",
    demoNote: "Understands Hinglish, informal slang, and unstructured customer queries with high semantic accuracy.",
    architectureNotes: "Hybrid pipeline: Instant cached answers for common questions, sub-second Groq inference for dynamic customer inquiries.",
    targetAudience: "Businesses getting 30+ repetitive customer chats daily where quick response times directly dictate revenue.",
    plans: [
      {
        name: "Basic Menu Bot",
        setupFee: "₹1,999",
        monthlyFee: "₹799 / mo",
        features: [
          "Interactive Menu & Button-Driven Flow",
          "Automated Business Hours & Welcome Greeting",
          "Instant FAQ Deflection (Pricing, Hours, Address)",
          "Lead Collection & Direct WhatsApp Notification",
          "Up to 1,000 Inbound Conversations / Month"
        ]
      },
      {
        name: "Plus AI Agent",
        setupFee: "₹3,999",
        monthlyFee: "₹1,499 / mo",
        recommended: true,
        features: [
          "Autonomous Neural AI trained on your Company Data",
          "Dynamic Product Recommendation & Live DB Search",
          "Natural Hindi, Hinglish & English Speech",
          "Smart Human Handoff with Full Ticket Context",
          "Automated Lead Push to CRM Webhooks"
        ]
      }
    ]
  },
  {
    id: "browser-extension",
    title: "Multi-Store Chrome Scraper & Automation Extension",
    shortName: "Chrome Extension",
    category: "tool",
    categoryLabel: "Workflow Tools",
    tagline: "Live price comparison scraper across Amazon, Flipkart & Croma with automated form filling.",
    description: "Custom Google Chrome extensions built on modern Manifest V3 architecture. Extracts competitor prices in real time, automates repetitive CRM data entry, and integrates sovereign dealer portals directly inside your browser.",
    tags: ["Chrome Extension V3", "Multi-Store Price Scraper", "Amazon Flipkart Croma", "Browser Automation", "Web Scraping"],
    image: "/showcase/browser-extension-price-checker.png",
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
