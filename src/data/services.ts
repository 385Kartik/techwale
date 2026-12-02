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
    id: "chatbox",
    title: "ChatBox — WhatsApp Business API & Shared Team Inbox",
    shortName: "ChatBox",
    category: "whatsapp",
    categoryLabel: "WhatsApp Platform",
    tagline: "Official WhatsApp Business API platform. Bulk broadcasts, automation and one shared inbox for your whole sales & support team.",
    description: "ChatBox is a WhatsApp Business API platform for Indian businesses. Get your official WhatsApp API number with green tick verification help, send bulk WhatsApp broadcast campaigns with approved message templates, automate replies, and let multiple agents chat from one number in a shared team inbox that syncs with your CRM.",
    tags: ["WhatsApp Business API", "Shared Team Inbox", "Bulk WhatsApp Broadcast", "WhatsApp Automation", "Green Tick Verification", "Multi-Agent WhatsApp", "WhatsApp CRM"],
    image: "/showcase/chatbox-team-inbox.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/chatbox",
    previewMetric: { val: "50+ Agents", label: "Simultaneous Multi-User Chat" },
    features: [
      "Multi-Agent Support: Multiple team members operate from a single official WhatsApp number",
      "Internal Private Notes: Staff can coordinate inside customer tickets without the customer seeing notes",
      "Collision Prevention: Live indicators show when a colleague is already typing a response",
      "Automated Routing & Assignment: Direct round-robin or department-based lead routing (Sales, Support)",
      "Bulk Broadcast Campaigns: Send personalized WhatsApp updates and offers with official opt-in templates",
      "WhatsApp Automation: Auto-replies, away messages, canned responses and rule-based chat routing",
      "Click-to-WhatsApp Ads: Leads from Facebook and Instagram ads land straight in the shared team inbox",
      "Instant CRM Webhooks: Automatically push new WhatsApp conversations and contact details to your database"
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
    architectureNotes: "Containerized Rails engine with asynchronous Sidekiq message queues and Redis pub/sub for sub-50ms message delivery.",
    targetAudience: "D2C and e-commerce brands, real estate, education, healthcare, travel and service businesses that sell and support customers on WhatsApp.",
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
    id: "chatsy",
    title: "ChatSy — Employee WhatsApp Monitoring & Call Tracking Software",
    shortName: "ChatSy",
    category: "whatsapp",
    categoryLabel: "WhatsApp Team Monitoring",
    tagline: "Employee WhatsApp monitoring for sales teams. Every chat and call on your company phones, in one manager dashboard.",
    description: "ChatSy is WhatsApp monitoring software for business owners and sales managers. Each sales executive links their company phone with a QR scan, and you get one dashboard with every customer chat, call log, deleted message and keyword alert across your team, so leads stop leaking and follow-ups stop getting missed.",
    tags: ["Employee WhatsApp Monitoring", "WhatsApp Team Monitor", "Sales Team Tracking", "Call Log Tracking", "Deleted Message Backup", "Keyword Alerts", "Multiple WhatsApp Numbers"],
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
      "Flat Plan Pricing: 2, 6 or 15 phones per plan at one monthly price, with no per-message charges"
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
    title: "Business CRM — Lead Management CRM with GST Billing & ERP",
    shortName: "Business CRM",
    category: "crm",
    categoryLabel: "CRM & GST Billing",
    tagline: "Lead management, GST invoicing, TDS and vendor ledgers in one CRM built for Indian businesses.",
    description: "A sales CRM and GST billing software in one dashboard. Track every lead from the first WhatsApp message to a closed deal, make numbered GST invoices, record TDS and credit notes, settle vendor payouts and see your real profit, with separate logins for each staff role.",
    tags: ["Lead Management CRM", "GST Billing Software", "TDS & Credit Notes", "Vendor Ledgers", "Staff Roles", "Sales Reports"],
    image: "/showcase/crm-admin-command-center.webp",
    mockupType: "browser",
    previewSubtitle: "techwale.in/crm-erp",
    previewMetric: { val: "GST-ready", label: "Invoices, TDS and credit notes" },
    features: [
      "Lead Management: Track every enquiry from the first WhatsApp message to a closed deal",
      "GST Invoicing: Numbered B2B and B2C tax invoices made from the order in one click",
      "TDS & Profit: TDS, vendor payouts and your margin on each sale worked out for you",
      "Credit Notes: Cancellations and refunds linked to the original invoice",
      "Staff Roles: Separate logins for owners, sales, accounts and logistics",
      "Reports & History: Sales reports, staff performance and a full log of every change"
    ],
    deliverables: [
      "A cloud CRM dashboard with your business name and logo",
      "Your products, tax rates and staff roles set up for you",
      "Automatic daily backups of your data",
      "Staff logins and an onboarding walkthrough for your team",
      "Excel and PDF export for leads, orders, invoices and ledgers"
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
        name: "Basic CRM",
        setupFee: "₹4,999",
        monthlyFee: "₹799 / mo",
        features: [
          "Simple, fast lead management dashboard",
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
        name: "Pro ERP",
        setupFee: "₹24,999",
        monthlyFee: "₹2,999 / mo",
        features: [
          "Full Enterprise Financial & Inventory Engine",
          "Automated TDS, GST & Vendor Settlement Engine",
          "Credit Notes & Adjustment Ledger",
          "Advanced Analytics & Executive Performance Reports",
          "Unlimited Staff Accounts & Your Own Private Database"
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
    image: "/showcase/whatsapp-vendor-bot.webp",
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
