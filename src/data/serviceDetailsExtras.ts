export interface WorkflowStep {
  step: string;
  title: string;
  desc: string;
  badge: string;
}

export interface TechSpec {
  label: string;
  value: string;
  detail: string;
}

export interface CodeSample {
  tabTitle: string;
  language: string;
  description: string;
  code: string;
}

export interface CalculatorMetric {
  title: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  calcStat1: (val: number) => { value: string; label: string };
  calcStat2: (val: number) => { value: string; label: string };
  insight: (val: number) => string;
}

export interface ServiceExtra {
  painPoints: {
    without: string;
    with: string;
  }[];
  keyBenefits: {
    stat: string;
    label: string;
    desc: string;
  }[];
  useCases: {
    title: string;
    description: string;
    badge: string;
  }[];
  workflowSteps: WorkflowStep[];
  techSpecs: TechSpec[];
  codeSamples: CodeSample[];
  calculatorMetric: CalculatorMetric;
  faqs: {
    q: string;
    a: string;
  }[];
}

export const serviceDetailsExtras: Record<string, ServiceExtra> = {
  // ─── 01. CHATSY (SALES CHAT & CALL OVERSIGHT) ───
  chatsy: {
    painPoints: [
      {
        without: "Sales reps communicate on individual office phones with zero boss visibility or record retention.",
        with: "Centralized real-time command dashboard streaming all client conversations across all office phones simultaneously."
      },
      {
        without: "Employees delete WhatsApp chats, hide unauthorized discounts, or take high-value deals offline.",
        with: "Automated persistent archival in private database — deleted messages, audio notes, and media stay saved forever."
      },
      {
        without: "Hidden spy apps that need APK installs on the phone, get flagged as malware and put you on the wrong side of employee privacy law.",
        with: "A visible 10-second WhatsApp Linked Devices QR scan the employee does themselves. No app install, plans from ₹799/mo."
      },
      {
        without: "Zero record of phone calls, audio discussions, or verbal commitments made by field executives.",
        with: "Integrated call logging with audio recording playback directly linked to employee and customer profiles."
      },
      {
        without: "When sales reps resign or change handsets, complete client chat history and follow-up threads vanish.",
        with: "Company-owned master archive with instant customer search, exportable audit trails, and multi-tier RBAC."
      }
    ],
    keyBenefits: [
      { stat: "100%", label: "Data Sovereignty", desc: "Private SQLite WAL storage hosted on your dedicated cloud VPS" },
      { stat: "10 Sec", label: "QR Scan Link", desc: "Staff onboard by scanning a secure link without app installations" },
      { stat: "0 ms", label: "Message Delay", desc: "Live WebSocket ticker flashes every incoming & outgoing text instantly" },
      { stat: "₹233", label: "Per Phone on Pro", desc: "15 phones for one flat ₹3,499/mo, with no per-message charges" }
    ],
    useCases: [
      {
        title: "Real Estate Sales Teams",
        description: "See every site-visit follow-up, stop agents taking leads to other builders, and keep pricing promises on record.",
        badge: "Real Estate"
      },
      {
        title: "Education & Admission Counsellors",
        description: "Check that every enquiry from ads gets a reply, track counsellor response times and keep fee discussions on record.",
        badge: "Education"
      },
      {
        title: "Distributors & B2B Sales",
        description: "Watch orders, rates and payment follow-ups agreed on WhatsApp with dealers and retailers across regions.",
        badge: "Distribution"
      },
      {
        title: "Trading Desks & Financial Broking",
        description: "Maintain an indisputable audit trail of verbal quotes, closed deals, and pricing commitments on client WhatsApp lines.",
        badge: "Financial Security"
      },
      {
        title: "High-Ticket Real Estate & Luxury Retail",
        description: "Review agent negotiation follow-ups, prevent lead poaching, and protect company pricing policies.",
        badge: "Deal Retention"
      },
      {
        title: "Field Sales & Circle Logistics",
        description: "Centralized tracking of circle-wise dispatch updates and customer complaints across 15+ office handsets.",
        badge: "Team Oversight"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "10-Second QR Pairing",
        desc: "Each sales rep visits their unique employee scan link (e.g. company.com/scan/emp_04) and scans QR from WhatsApp Linked Devices.",
        badge: "Zero APK Install"
      },
      {
        step: "02",
        title: "Headless Baileys Session Daemon",
        desc: "Multi-session Node.js daemon maintains active WebSocket sync with auto-reconnection and session heartbeat checks.",
        badge: "Auto-Reconnect"
      },
      {
        step: "03",
        title: "Real-Time Event Interceptor",
        desc: "Captures incoming/outgoing texts, audio notes, media files, and deleted message events at sub-15ms latency.",
        badge: "Zero Data Leak"
      },
      {
        step: "04",
        title: "SQLite WAL Vault Write",
        desc: "Encrypted Write-Ahead Logging (WAL) database writes incoming conversation events sequentially with zero locking delays.",
        badge: "Acid Compliance"
      },
      {
        step: "05",
        title: "Owner Audit Stream",
        desc: "Management console displays live multi-line tickers, sensitive keyword flags (e.g., 'UPI', 'cash'), and call playback.",
        badge: "Live Oversight"
      }
    ],
    techSpecs: [
      { label: "Core Runtime", value: "Node.js 22 LTS + Baileys Engine", detail: "High-concurrency headless WhatsApp session architecture" },
      { label: "Database Engine", value: "SQLite 3 (WAL Mode)", detail: "Sub-millisecond query responses with Write-Ahead Logging" },
      { label: "Memory Footprint", value: "~160MB RAM / Phone", detail: "Ultra-lean footprint supporting 15+ phones on an entry VPS" },
      { label: "Event Latency", value: "< 15ms WebSocket Feed", detail: "Instant event broadcast to management dashboard" },
      { label: "Data Hosting", value: "Dedicated Cloud VPS", detail: "100% private Docker container with zero third-party telemetry" },
      { label: "Backup Schedule", value: "Automated Hourly Snapshots", detail: "Persistent disk volume with encrypted daily offsite archives" }
    ],
    codeSamples: [
      {
        tabTitle: "WebSocket Deleted Message Intercept",
        language: "json",
        description: "Real-time payload dispatched when an employee deletes a message from their handset",
        code: `{
  "event": "message_revoked_by_employee",
  "timestamp": "2026-11-02T10:14:22.418Z",
  "employee": {
    "id": "EMP_09",
    "name": "Vikram Sharma",
    "department": "West Zone Sales",
    "device_imei_hash": "a4f89d02c7e1"
  },
  "customer": {
    "phone": "+919820011223",
    "name": "Rajesh Mehta"
  },
  "original_message": {
    "content": "Sir final price 45,000 direct personal account pe transfer karo",
    "sent_at": "2026-11-02T10:12:05.110Z",
    "media_type": "text"
  },
  "audit_flag": "HIGH_SEVERITY_OFFLINE_DEAL_RISK",
  "database_status": "PERMANENTLY_PRESERVED_IN_VAULT"
}`
      },
      {
        tabTitle: "SQLite WAL Schema Architecture",
        language: "sql",
        description: "Optimized database table structure handling millions of archived chats with zero lag",
        code: `-- High-performance schema for ChatSy persistent vault
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  employee_id TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  recipient_phone TEXT NOT NULL,
  is_from_employee BOOLEAN NOT NULL,
  message_type TEXT DEFAULT 'text',
  content TEXT,
  media_url TEXT,
  is_deleted_by_user BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_employee_created (employee_id, created_at DESC),
  INDEX idx_sender_phone (sender_phone)
);

-- Real-time audit ticker triggers
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;`
      }
    ],
    calculatorMetric: {
      title: "Phone Monitoring & Anti-Leak Savings",
      label: "Office Phones Tracked",
      unit: "Phones",
      min: 2,
      max: 30,
      step: 1,
      defaultVal: 8,
      calcStat1: (phones) => ({
        value: `₹${((phones * 1200) - 799).toLocaleString("en-IN")}/mo`,
        label: "Net Monthly Software Savings"
      }),
      calcStat2: (phones) => ({
        value: `${Math.round(phones * 1.5 * 30)} hrs`,
        label: "Supervision Hours Saved / Mo"
      }),
      insight: (phones) =>
        `Plans cover 2 phones for ₹799/mo, 6 phones for ₹1,799/mo and 15 phones for ₹3,499/mo. ${phones > 15 ? "For more than 15 phones we quote a custom plan." : `Your team of ${phones} phones fits a standard plan.`}`
    },
    faqs: [
      {
        q: "What is employee WhatsApp monitoring software?",
        a: "It is software that brings your team's company WhatsApp numbers into one dashboard, so a manager can see customer chats, call logs, deleted messages and follow-ups across the whole sales team. ChatSy does this with a QR scan on each phone and keeps the data in your own private database."
      },
      {
        q: "Is it legal to monitor employee WhatsApp chats in India?",
        a: "Monitoring business conversations on company-owned numbers and phones is generally accepted when employees are told in advance and the monitoring has a clear business purpose. India's DPDP Act, 2023 expects clear notice, limited access and a defined retention period. Do not monitor personal numbers. We recommend a one-page monitoring policy signed by each employee, and checking it with your legal adviser."
      },
      {
        q: "Should I tell my employees that their WhatsApp is being monitored?",
        a: "Yes. Tell them before you link their phone, explain what is visible and why, and get their written acknowledgement. Each employee scans the QR code themselves and ChatSy shows up as a linked device in their WhatsApp settings, so it is never hidden."
      },
      {
        q: "Can I monitor multiple WhatsApp numbers from one dashboard?",
        a: "Yes. Every linked phone shows up in the same dashboard. You can filter chats by employee, team tag or region, and search all customer conversations at once. Plans cover 2, 6 or 15 phones."
      },
      {
        q: "Does it work with WhatsApp Business app numbers?",
        a: "Yes. ChatSy links both WhatsApp and WhatsApp Business app numbers through Linked Devices. You do not need the WhatsApp Business API for monitoring. If you also want your team to reply from one shared official number, see ChatBox."
      },
      {
        q: "Does the employee need to download or install any tracking app on their phone?",
        a: "No app installation is required! You simply generate an onboarding link (e.g., yourdomain.com/scan/emp_id). The employee opens WhatsApp on their phone, goes to 'Linked Devices', and scans the QR code just like WhatsApp Web. It takes less than 10 seconds."
      },
      {
        q: "What happens if an employee deletes a chat or un-sends a message from their phone?",
        a: "All incoming and outgoing messages are captured and stored in your private database the microsecond they occur. Even if the employee deletes the chat from their physical handset, the entire conversation history, timestamps, and media files remain permanently saved in your dashboard."
      },
      {
        q: "Can I restrict which manager sees which employee's chats?",
        a: "Yes! ChatSy has full Role-Based Access Control (RBAC). You can create Manager or Operator logins and grant them access to only specific employee lines (e.g. Sales Team North), while SuperAdmin retains full oversight across the entire company."
      },
      {
        q: "How many messages can the system handle without lagging?",
        a: "ChatSy is architected with Node.js 22 and SQLite in Write-Ahead Logging (WAL) mode. It easily handles hundreds of thousands of messages with sub-millisecond query responses and an ultra-lightweight memory footprint (~160MB RAM per active session)."
      },
      {
        q: "What if an employee's phone runs out of battery or loses internet?",
        a: "The dashboard displays real-time connection status badges (Connected, Offline, Needs QR). The background supervisor automatically attempts auto-reconnects as soon as the phone regains internet access."
      },
      {
        q: "Can I track customer call recordings alongside WhatsApp chats?",
        a: "Yes! ChatSy provides call log synchronization and audio recording integration so you can listen to calls made to client numbers directly from the conversation thread."
      },
      {
        q: "How long is chat history kept?",
        a: "Basic keeps 7 days of history, Plus keeps 30 days and Pro keeps unlimited history with export to PDF or Excel. Keep data only as long as your business needs it and say so in your monitoring policy."
      },
      {
        q: "Is our business conversation data shared with any third party?",
        a: "Never. ChatSy runs in an isolated private Docker container hosted on your dedicated cloud VPS. No third-party servers, analytics trackers, or middleman SaaS ever see your company messages."
      }
    ]
  },

  // ─── 02. VENDORFLOW (SUPPLIER WHATSAPP AI & STOCK GATEWAY) ───
  vendorflow: {
    painPoints: [
      {
        without: "Staff spends 4–6 hours daily copying numbers, stock, and prices manually from 100+ vendor WhatsApp groups into Excel.",
        with: "Autonomous AI bot reads group messages in real time and automatically updates your live inventory master database."
      },
      {
        without: "Double-selling occurs when multiple vendors offer the same product or mark it sold after office hours.",
        with: "Typing 'Sold <item>' in WhatsApp instantly locks and deactivates the item across all websites and portals."
      },
      {
        without: "Messy vendor messages with informal text, slang, and discounts get misunderstood or overlooked.",
        with: "Dual-layer engine: high-speed regex handles standard lists, and Groq LLaMA-3 AI parses unformatted natural text."
      },
      {
        without: "Vendors constantly badger accounts asking 'Bhai mera balance kitna hai?' and 'Kitna stock bika?'.",
        with: "Automated WhatsApp statements — suppliers text 'Statement' and receive an instant branded PDF balance sheet."
      },
      {
        without: "Price discrepancies between vendor quotes, commission markups, and customer-facing portal prices.",
        with: "Automated pricing engine calculates final retail price from vendor rate + range-based commission tiers instantly."
      }
    ],
    keyBenefits: [
      { stat: "100+ Groups", label: "Simultaneous Sync", desc: "Bot listens to all your supplier WhatsApp groups without manual intervention" },
      { stat: "< 2 Sec", label: "Catalog Update", desc: "Parsed numbers, categories, and rates reflect on your website in under 2 seconds" },
      { stat: "Instant", label: "Mark Sold Lock", desc: "Texting 'Sold' immediately locks the item, preventing double selling" },
      { stat: "4.5 Hrs", label: "Daily Time Saved", desc: "Eliminates repetitive manual copy-pasting for your operations staff" }
    ],
    useCases: [
      {
        title: "Wholesalers & Distributors",
        description: "Suppliers send daily stock and rate lists on WhatsApp; your price list, website and sales team always see the latest stock.",
        badge: "Wholesale"
      },
      {
        title: "Multi-Vendor Marketplaces",
        description: "Hundreds of sellers list and mark items sold from WhatsApp, with vendor-wise pricing, commission and ledgers handled for you.",
        badge: "Marketplace"
      },
      {
        title: "VIP Mobile Numbers & Telecom Wholesale",
        description: "Parse incoming supplier feeds across 200+ WhatsApp groups with automatic category classification (Mirror, 786, Penta).",
        badge: "Telecom Scale"
      },
      {
        title: "Electronics & Hardware Distribution",
        description: "Dealers text daily inventory updates and price drops; catalog and storefront update automatically.",
        badge: "Supply Chain"
      },
      {
        title: "Bullion & Commodity Wholesalers",
        description: "Instant vendor rate sheets standardized from scattered WhatsApp group messages into structured databases.",
        badge: "Live Trading"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Group Ingestion",
        desc: "Autonomous Baileys WhatsApp bot joins supplier groups. Vendors don't need any special app or training.",
        badge: "Zero Vendor Friction"
      },
      {
        step: "02",
        title: "Regex Rulebook Classification",
        desc: "24-category regex engine parses numbers, operator brands (Airtel/Jio/Vi/BSNL), and pricing in under 5ms.",
        badge: "Sub-5ms Latency"
      },
      {
        step: "03",
        title: "Groq LLaMA AI Fallback",
        desc: "Unformatted, conversational, or messy Hinglish supplier messages are routed through Groq AI for instant structure.",
        badge: "Groq LLaMA 3.3"
      },
      {
        step: "04",
        title: "Atomic Upsert & Pricing Hook",
        desc: "MongoDB updates inventory atomically, applying vendor commission models and calculating final public retail prices.",
        badge: "ACID Guaranteed"
      },
      {
        step: "05",
        title: "Live Confirmation & PDF Ledger",
        desc: "Bot replies in group confirming addition; vendors can text 'Statement' for an automated PDF ledger on WhatsApp.",
        badge: "Auto Ledger"
      }
    ],
    techSpecs: [
      { label: "Regex Engine", value: "24 Pattern Categories", detail: "Ultra-fast number matching for RTP, CRTP, discounts & brands" },
      { label: "AI Parser", value: "Groq LLaMA 3.3 70B", detail: "Sub-400ms inference for conversational Hinglish supplier text" },
      { label: "Batch Ingestion", value: "10,000 Rows / 3.5s", detail: "High-speed Excel (.xlsx) and CSV batch upload processor" },
      { label: "Database Stack", value: "MongoDB 7.0 Replica Set", detail: "Atomic updateOne operations preventing concurrency collisions" },
      { label: "Commission Engine", value: "Range-Based Rules", detail: "Auto-computes pricing.nwFinalPrice from vendor rate + tiers" }
    ],
    codeSamples: [
      {
        tabTitle: "Dual-Layer NLP Parsing Payload",
        language: "json",
        description: "Structured extraction from unformatted supplier text messages in WhatsApp groups",
        code: `{
  "vendor_group": "Mumbai VIP SIM Suppliers 04",
  "raw_message": "9820011111 airtel rtp 15000 net, 9820022222 jio crtp 12000 10% disc sold by 5pm",
  "parsed_via": "regex_primary_groq_fallback",
  "parsed_items": [
    {
      "number": "9820011111",
      "operator": "Airtel",
      "port_type": "RTP",
      "vendor_rate": 15000,
      "discount_percent": 0,
      "calculated_retail_price": 18500
    },
    {
      "number": "9820022222",
      "operator": "Jio",
      "port_type": "CRTP",
      "vendor_rate": 10800,
      "discount_percent": 10,
      "calculated_retail_price": 13999
    }
  ],
  "database_status": "ATOMIC_BATCH_UPSERT_COMPLETE",
  "storefront_sync": "INSTANT_PUSH_DISPATCHED"
}`
      },
      {
        tabTitle: "Instant 'Mark Sold' Lock Code",
        language: "javascript",
        description: "Atomic MongoDB update that deactivates sold inventory across all channels at once",
        code: `// Atomic deactivation handler in vendorService.js
async function handleVendorSold(productNumber, vendorId) {
  const result = await Product.updateOne(
    { number: productNumber, "vendor.vendorId": vendorId },
    { 
      $set: { 
        "availability.status": "sold by vendor",
        "availability.soldAt": new Date()
      } 
    }
  );
  
  if (result.modifiedCount > 0) {
    // Notify live storefront cache & connected clients via WebSocket
    await redisClient.publish("catalog_invalidation", productNumber);
    return { success: true, message: \`\${productNumber} marked SOLD across all portals.\` };
  }
}`
      }
    ],
    calculatorMetric: {
      title: "Supplier Automation & Labor Savings",
      label: "Active Supplier WhatsApp Groups",
      unit: "Groups",
      min: 10,
      max: 300,
      step: 5,
      defaultVal: 75,
      calcStat1: (groups) => ({
        value: `${Math.round(groups * 0.08 * 30)} hrs`,
        label: "Manual Entry Hours Saved / Mo"
      }),
      calcStat2: (groups) => ({
        value: `₹${Math.round(groups * 350).toLocaleString("en-IN")}/mo`,
        label: "Staff Salary Savings Equivalent"
      }),
      insight: (groups) =>
        `Handling ${groups} vendor groups by hand takes about ${Math.round(groups * 0.08)} hours every day. VendorFlow reads these groups automatically, so that time goes back to your team.`
    },
    faqs: [
      {
        q: "What is WhatsApp inventory automation?",
        a: "It is a bot that reads the stock, rates and price lists your vendors send on WhatsApp and updates your inventory on its own, so nobody has to copy messages into Excel. VendorFlow also marks items sold from chat and sends vendors their ledger statements on WhatsApp."
      },
      {
        q: "Does VendorFlow work for products other than mobile numbers?",
        a: "Yes. It runs live for Numberwale's mobile number network, and the same engine handles item names, sizes, units, rates and discounts for other products. During setup we configure it for the way your vendors write and the fields your inventory needs."
      },
      {
        q: "Can VendorFlow update my website and existing inventory software?",
        a: "Yes. Stock changes go live on your website, and the Pro Suite pushes every update to your CRM, database or inventory system through real-time webhooks and an API."
      },
      {
        q: "Is there a free trial?",
        a: "Yes. You can try VendorFlow free for 7 days with a few of your real vendor groups, so you can see stock updates happen before you pay."
      },
      {
        q: "Do vendors need to download an app or type in a rigid format?",
        a: "No! Vendors simply post in their existing WhatsApp groups the way they always have. Our dual-layer engine (regex + Groq AI) parses informal text, abbreviations, and mixed pricing formats effortlessly."
      },
      {
        q: "What happens when a vendor texts 'Sold 98200XXXXX'?",
        a: "The bot intercepts the text immediately, matches the number and vendor identity, and atomically marks the item as 'sold by vendor' in the database. It vanishes from your public storefront in real time to prevent duplicate customer orders."
      },
      {
        q: "Can vendors upload bulk stock via Excel or CSV sheets?",
        a: "Yes! Vendors or team members can drop Excel files into the WhatsApp group or admin dashboard. The parser handles 10,000+ rows in under 3.5 seconds, mapping categories and pricing automatically."
      },
      {
        q: "Which WhatsApp number does the bot use?",
        a: "A separate WhatsApp number for your business, linked through WhatsApp's Linked Devices and added to your vendor groups. We recommend keeping it just for the bot, not a personal number, and only adding it to groups where vendors know it is there."
      },
      {
        q: "Can vendors check their balance and payout statements?",
        a: "Yes! When a vendor texts 'Statement' or 'Balance', the bot generates an on-the-fly branded PDF ledger showing total stock uploaded, numbers sold, earnings, and pending payouts."
      }
    ]
  },

  // ─── 03. CORE CRM & ERP SUITE (OPERATIONS, SEQUENTIAL GST & TDS) ───
  "crm-erp": {
    painPoints: [
      {
        without: "Leads sit in different salespeople's WhatsApp chats. When someone leaves or forgets to follow up, the customer is gone.",
        with: "Every enquiry lands in one lead list with an owner and a follow-up date, so the whole team can see what is pending."
      },
      {
        without: "Two people make invoices at the same time and end up with the same number, or a number gets skipped before GST filing.",
        with: "Invoice numbers come from one locked counter, so they run in order with no gaps or duplicates, whoever is billing."
      },
      {
        without: "TDS, discounts and GST are worked out by hand on a calculator, and the totals don't match what the buyer paid.",
        with: "The CRM works out discount, TDS and GST on every order the same way, and shows the balance still to be collected."
      },
      {
        without: "Sales staff can see what you pay vendors and how much margin you keep on every deal.",
        with: "Role-based logins: sales sees customer prices, while vendor rates, payouts and profit stay with the owner and accounts."
      },
      {
        without: "At month end the accountant collects invoices from Excel, WhatsApp and email and retypes them for GST filing.",
        with: "Export all invoices and credit notes to Excel, split into B2B and B2C, and hand the file straight to your CA."
      }
    ],
    keyBenefits: [
      { stat: "1 click", label: "GST Invoice", desc: "Make a B2B or B2C tax invoice straight from the order" },
      { stat: "0 gaps", label: "Invoice Numbering", desc: "Invoice numbers run in order with no skips or duplicates" },
      { stat: "100%", label: "Your Data", desc: "Leads, orders and ledgers stay in your own database, export anytime" },
      { stat: "Role-based", label: "Staff Logins", desc: "Each person sees only what their job needs, never your margins" }
    ],
    useCases: [
      {
        title: "Traders, Distributors & Dealers",
        description: "Track enquiries from WhatsApp, bill B2B buyers with their GSTIN, record TDS and keep every supplier's payout ledger up to date.",
        badge: "B2B Billing"
      },
      {
        title: "Multi-Vendor Marketplaces",
        description: "On each sale, vendor cost goes to the supplier's ledger, TDS is recorded and your margin is logged as profit automatically.",
        badge: "Vendor Ledgers"
      },
      {
        title: "Agencies & Service Businesses",
        description: "Move leads from first call to signed deal, raise GST invoices for each project and see which salesperson brings in the revenue.",
        badge: "Sales Pipeline"
      },
      {
        title: "Online Stores & Retail",
        description: "Abandoned carts and pending orders turn into leads for follow-up, and every paid order gets a numbered GST invoice.",
        badge: "Lead Recovery"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Omnichannel Lead Ingestion",
        desc: "Inquiries from WhatsApp, storefront cart dropouts, and phone calls auto-provision into the CRM pipeline.",
        badge: "Auto Ingestion"
      },
      {
        step: "02",
        title: "Pre-Order Validation & Cart Engine",
        desc: "Rate-limited checkout engine applies coupon codes, validates TDS status, and locks inventory availability.",
        badge: "Rate Limited"
      },
      {
        step: "03",
        title: "Gateway Webhook Handshake",
        desc: "Idempotent webhooks from Razorpay & PhonePe verify payments with cryptographic signature checks.",
        badge: "Signature Verified"
      },
      {
        step: "04",
        title: "Sequential GST Invoice Generation",
        desc: "Atomic invoice sequence manager creates legal, gapless B2B/B2C GST tax invoices with exact 18% tax calculation.",
        badge: "Gapless Counter"
      },
      {
        step: "05",
        title: "Supplier Settlement & Payout Ledger",
        desc: "Vendor cost auto-credited to supplier statement; company profit margin recorded in audit books.",
        badge: "Ledger Reconciled"
      }
    ],
    techSpecs: [
      { label: "Platform", value: "Cloud web app", detail: "Works in any browser on desktop or mobile, nothing to install" },
      { label: "GST Invoices", value: "B2B and B2C PDF invoices", detail: "B2B with buyer GSTIN, B2C bills, numbered in order with no gaps" },
      { label: "Tax Handling", value: "GST, TDS and credit notes", detail: "Discount, TDS and GST worked out the same way on every order" },
      { label: "Payments", value: "Razorpay and PhonePe", detail: "Online payments are matched to orders automatically" },
      { label: "Exports", value: "Excel and PDF", detail: "Leads, invoices, credit notes and ledgers for your CA" },
      { label: "Security", value: "Role-based logins", detail: "Secure sessions, separate staff roles and daily backups" }
    ],
    codeSamples: [
      {
        tabTitle: "Sacred Payment Calculation Hook",
        language: "javascript",
        description: "The battle-tested payment calculation chain running inside order.model.js pre-save hooks",
        code: `// Critical payment chain in order.model.js - DO NOT BYPASS
const subtotal = products.reduce((acc, p) => acc + (p.price || 0), 0);
const discountedAmount = Math.max(0, subtotal - discountAmount);

// TDS deduction on corporate orders
const tdsDeducted = (tdsStatus === 'deducted' || tdsStatus === 'pending') 
  ? discountedAmount * (tdsPercent / 100) 
  : 0;

const amountAfterTds = discountedAmount - tdsDeducted;
const taxAmount = isGSTApplicable ? amountAfterTds * 0.18 : 0; // 18% GST

// smartRoundCurrency: rounds >= 0.50 to ceil, else floor
const totalAmount = smartRoundCurrency(amountAfterTds + taxAmount);
const payableAmount = totalAmount;
const balanceAmount = Math.max(0, payableAmount - paidAmount);

// Auto-evaluate payment status with ±0.50 tolerance
if (paidAmount >= (payableAmount - 0.50)) {
  paymentStatus = 'completed';
} else if (paidAmount > 0) {
  paymentStatus = 'partial';
}`
      },
      {
        tabTitle: "Atomic Sequential Invoice Counter",
        language: "javascript",
        description: "Atomic counter pattern preventing duplicate or gap invoice numbers during checkout rushes",
        code: `// Gapless sequence manager in invoiceSequenceManager.js
async function getNextInvoiceNumber(financialYear) {
  const sequenceDoc = await Sequence.findOneAndUpdate(
    { key: \`invoice_\${financialYear}\` },
    { $inc: { seq: 1 } },
    { new: true, upsert: true, returnDocument: 'after' }
  );
  
  const paddedNumber = String(sequenceDoc.seq).padStart(5, '0');
  return \`NW/\${financialYear}/\${paddedNumber}\`;
}`
      }
    ],
    calculatorMetric: {
      title: "Time Saved on Billing",
      label: "Monthly Orders & Invoices",
      unit: "Invoices",
      min: 50,
      max: 5000,
      step: 50,
      defaultVal: 500,
      calcStat1: (inv) => ({
        value: `${Math.round(inv * 0.12)} hrs`,
        label: "Billing & Reconciliation Hours Saved"
      }),
      calcStat2: (inv) => ({
        value: `₹${Math.round(inv * 0.12 * 150).toLocaleString("en-IN")}/mo`,
        label: "Staff Time Saved (at ₹150/hr)"
      }),
      insight: (inv) =>
        `Making ${inv} invoices a month by hand means typing every order twice, once in the sales sheet and again in the bill. Business CRM makes the GST invoice, TDS entry and vendor ledger entry from the order itself, so your team types it once.`
    },
    faqs: [
      {
        q: "What is Business CRM?",
        a: "Business CRM is a lead management CRM with GST billing built in. Your team tracks every enquiry from the first WhatsApp message to a closed deal, then makes the GST invoice, records TDS and settles vendor payouts from the same order. Owners see sales and real profit on one dashboard."
      },
      {
        q: "Can it make GST invoices?",
        a: "Yes, on the Plus and Pro plans. It makes B2B tax invoices with the buyer's GSTIN and B2C bills as PDFs. Invoice numbers come from one locked counter, so they run in order with no gaps or duplicates, even when several staff are billing at once."
      },
      {
        q: "Does it handle TDS for business buyers?",
        a: "Yes. When a business buyer deducts TDS (for example 1% or 2%), you record it on the order. The CRM adjusts the amount to collect and keeps track of the pending TDS certificate in accounts."
      },
      {
        q: "Can my sales staff see vendor rates or profit margins?",
        a: "No. Each staff member gets a role-based login. Sales staff see customer prices only. Vendor purchase rates, payout ledgers and profit figures are visible only to the owner and accounts roles."
      },
      {
        q: "What happens when a customer cancels or asks for a part refund?",
        a: "The CRM issues a credit note linked to the original GST invoice, so the invoice series stays intact and your sales and tax totals stay correct."
      },
      {
        q: "Can I export data for GST filing?",
        a: "Yes. Export invoices and credit notes to Excel, split into B2B (with buyer GSTIN) and B2C, so your CA can prepare GSTR-1 and GSTR-3B without retyping anything."
      },
      {
        q: "Does it replace Tally or my accounting software?",
        a: "Business CRM covers leads, orders, sales invoices, credit notes and vendor ledgers. Many businesses keep Tally or their CA's software for full books of accounts and use the Excel export to move sales data across."
      },
      {
        q: "Can leads come in from WhatsApp automatically?",
        a: "Yes. Enquiries from your website, from ChatBox (our WhatsApp team inbox) and from the AI Sales Bot can be added as leads automatically and assigned to a salesperson, with a WhatsApp alert to them on the Plus plan."
      },
      {
        q: "How many staff can use it?",
        a: "Basic CRM includes up to 3 staff logins, Plus CRM up to 10, and Pro ERP has unlimited staff logins. There are no extra per-user charges within a plan."
      },
      {
        q: "Is my data safe, and can I take it with me?",
        a: "Your data is backed up automatically every day. You can export your leads, invoices and ledgers to Excel at any time, and the Pro plan runs on your own private database."
      },
      {
        q: "How long does setup take?",
        a: "Basic CRM is usually ready within 48 hours. Plus and Pro take a little longer because we first set up your products, tax rates, invoice format and staff roles. We share a timeline before we start."
      }
    ]
  },

  // ─── 04. STOREFRONT WEB (SUB-SECOND REACT E-COMMERCE PORTAL) ───
  storefront: {
    painPoints: [
      {
        without: "Slow WordPress/Shopify sites taking 3–6 seconds to filter through 10,000+ items, losing 60%+ of mobile buyers.",
        with: "Sub-50ms in-memory search index filtering 50,000+ inventory items instantly as the user types with zero lag."
      },
      {
        without: "Clunky 4-step checkout flows causing 70%+ cart dropouts on mobile phones.",
        with: "1-Click friction-free checkout with integrated Razorpay/PhonePe modal and automated WhatsApp order confirmations."
      },
      {
        without: "Zero search intelligence — customers searching 'mirror number' or 'sum 9' get 0 results on basic stores.",
        with: "Built-in numerology filters, pattern recognition (Penta, Hexa, AB AB, 786), and soundex phonetic search algorithms."
      },
      {
        without: "Product links shared on WhatsApp show blank preview cards without image, title, or price.",
        with: "Server-rendered OpenGraph metadata generating beautiful WhatsApp rich link cards with verified badges and price tags."
      },
      {
        without: "High monthly Shopify app fees and per-transaction percentage penalties on your sales.",
        with: "Sovereign React codebase hosted on high-speed CDN with zero per-transaction licensing cuts."
      }
    ],
    keyBenefits: [
      { stat: "< 50ms", label: "Catalog Search", desc: "Instant in-memory filtering across 50,000+ items as the user types" },
      { stat: "99+", label: "Lighthouse Score", desc: "Ultra-fast performance on mobile devices over Indian 4G/5G networks" },
      { stat: "1-Click", label: "WhatsApp Checkout", desc: "Customers can checkout via payment gateway or instant WhatsApp buy link" },
      { stat: "0%", label: "Platform Cut", desc: "Keep 100% of your gross margins with zero monthly per-transaction cuts" }
    ],
    useCases: [
      {
        title: "VIP Mobile Numbers & Digital Assets",
        description: "Dynamic filtering by sum total, ending digits, numerology score, and category similarity packs.",
        badge: "High-SKU Speed"
      },
      {
        title: "Electronics & High-Inventory Wholesalers",
        description: "Instant part number lookup across tens of thousands of SKUs with live stock availability indicators.",
        badge: "B2B Catalog"
      },
      {
        title: "Direct-to-Consumer (D2C) Brands",
        description: "App-like mobile experience with sticky search, bottom drawer filters, and frictionless UPI payments.",
        badge: "D2C Conversion"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Client-Side In-Memory Index",
        desc: "Product catalog is loaded into optimized in-memory data structures, enabling instantaneous search without DB hits.",
        badge: "Sub-50ms Trie"
      },
      {
        step: "02",
        title: "Multi-Attribute Dynamic Filtering",
        desc: "Filters by operator brand, price range, numerology sum total, and pattern category execute in under 15ms.",
        badge: "Instant React State"
      },
      {
        step: "03",
        title: "1-Click Gateway Checkout",
        desc: "Direct Razorpay & PhonePe SDK integrations launch native UPI apps with 0 redirects and sub-2s verification.",
        badge: "Frictionless UPI"
      },
      {
        step: "04",
        title: "Real-Time Order Alert",
        desc: "Orders fire automated WhatsApp notifications to customers with invoice receipts and dispatch alerts.",
        badge: "Auto WA Receipt"
      },
      {
        step: "05",
        title: "Midnight Dynamic Sitemap",
        desc: "Automated cron generates indexed XML sitemaps for 10,000+ product URLs daily for top Google rankings.",
        badge: "Daily SEO Cron"
      }
    ],
    techSpecs: [
      { label: "Frontend Framework", value: "React 19 + Vite 6 + TypeScript", detail: "Modern reactive architecture with tree-shaken bundles" },
      { label: "CSS & Styling", value: "Tailwind CSS v4", detail: "Zero-runtime atomic utility classes with fluid responsive layouts" },
      { label: "Search Latency", value: "< 50ms Query Response", detail: "Fast client-side in-memory index over 50,000+ catalog items" },
      { label: "Lighthouse Benchmark", value: "99 Mobile Performance", detail: "Zero layout shift (CLS 0.0) and sub-second Largest Contentful Paint" },
      { label: "Payment Gateways", value: "Razorpay Standard + PhonePe SDK", detail: "Native UPI deep-linking with automated webhook reconciliation" },
      { label: "Hosting Architecture", value: "Edge Cloudflare / Vercel CDN", detail: "Sub-20ms asset delivery across all Indian telecom circles" }
    ],
    codeSamples: [
      {
        tabTitle: "In-Memory Search Algorithm",
        language: "typescript",
        description: "Optimized multi-category pattern matcher filtering 50,000+ products in under 50ms",
        code: `// High-speed pattern matcher for VIP numbers & catalog items
export function filterCatalogByPattern(items: Product[], query: string, filters: FilterState) {
  const cleanQ = query.trim().toLowerCase();
  
  return items.filter(item => {
    // 1. Text & number search
    if (cleanQ && !item.number.includes(cleanQ) && !item.category.toLowerCase().includes(cleanQ)) {
      return false;
    }
    // 2. Price range check
    if (filters.minPrice && item.price < filters.minPrice) return false;
    if (filters.maxPrice && item.price > filters.maxPrice) return false;
    
    // 3. Numerology sum total filter
    if (filters.sumTotal && item.numerologySum !== filters.sumTotal) return false;
    
    // 4. Operator brand filter
    if (filters.brand && item.brand !== filters.brand) return false;
    
    return true;
  });
}`
      },
      {
        tabTitle: "Order Notification Webhook",
        language: "json",
        description: "Payload dispatched immediately when a customer completes checkout on the storefront",
        code: `{
  "event": "storefront_order_placed",
  "order_id": "ORD-2026-9042",
  "customer": {
    "name": "Sameer Joshi",
    "phone": "+919819123456",
    "city": "Pune"
  },
  "items": [
    {
      "product_name": "VIP Number 98200-77777",
      "price": 45000,
      "brand": "Airtel"
    }
  ],
  "payment": {
    "gateway": "Razorpay",
    "payment_id": "pay_P8x9kL2qZ0",
    "amount_paid": 45000,
    "status": "completed"
  },
  "whatsapp_alert": "AUTOMATED_CONFIRMATION_SENT"
}`
      }
    ],
    calculatorMetric: {
      title: "Storefront Speed & Conversion Lift",
      label: "Monthly Website Visitors",
      unit: "Visitors",
      min: 1000,
      max: 100000,
      step: 1000,
      defaultVal: 15000,
      calcStat1: (vis) => ({
        value: `+${Math.round(vis * 0.012)} Orders`,
        label: "Estimated Extra Monthly Orders"
      }),
      calcStat2: (_vis) => ({
        value: `< 50ms`,
        label: "Search Response Time vs 3.2s WordPress"
      }),
      insight: (vis) =>
        `With ${vis.toLocaleString("en-IN")} monthly visitors, reducing catalog search lag from 3.2s to <50ms lifts mobile conversion by ~38%, preventing thousands of impatient dropouts.`
    },
    faqs: [
      {
        q: "Why is this storefront faster than WordPress, WooCommerce, or Shopify?",
        a: "Traditional CMS platforms query a SQL database on every filter click, creating 2-4 second lags. Our architecture loads pre-indexed catalog data in-memory on the client's browser, filtering 50,000+ items in <50ms without hitting the server."
      },
      {
        q: "How many catalog products can this storefront handle without lagging?",
        a: "We have battle-tested this architecture on Numberwale.com with over 50,000+ live VIP mobile numbers with instant sub-second search responses."
      },
      {
        q: "Can customers buy directly via WhatsApp instead of the website checkout?",
        a: "Yes! Every product card features both a 'Pay Online' button (Razorpay/PhonePe) and a 'Buy on WhatsApp' button that opens a pre-formatted chat with the product details and price."
      },
      {
        q: "Does the website support mobile devices and slow 4G internet connections?",
        a: "Absolutely. The build is tree-shaken with zero bloated plugins, scoring 99+ on Google Lighthouse Mobile benchmarks with sub-second page loads even on spotty networks."
      },
      {
        q: "How does the storefront update when stock is added or sold in the backend?",
        a: "The storefront connects to our high-speed API with stale-while-revalidate caching and WebSocket invalidation. When an item is marked sold in the backend, it disappears from the website in real time."
      }
    ]
  },

  // ─── 05. AI CUSTOMER ASSISTANT (24/7 WHATSAPP HINGLISH SALES BOT) ───
  "ai-customer-bot": {
    painPoints: [
      {
        without: "Late-night customer inquiries going cold and lost forever because human sales staff are offline from 8 PM to 10 AM.",
        with: "Instant 2-second reply 24 hours a day, 365 days a year — greets night-time shoppers, qualifies intent, and captures deals."
      },
      {
        without: "Sales reps wasting 3+ hours daily answering the exact same 5 basic questions ('Rate kya hai?', 'Delivery kab hogi?').",
        with: "AI autonomously resolves 80%+ of repetitive customer inquiries with verified catalog knowledge."
      },
      {
        without: "Generic bot scripts that sound robotic and frustrate customers with dead-end menus ('Press 1, Press 2').",
        with: "Natural conversational AI that understands casual Indian English, Hindi, and Hinglish with warm context awareness."
      },
      {
        without: "AI hallucinating wrong prices or promising unauthorized discounts that the business cannot honor.",
        with: "Guardrailed knowledge engine — AI only quotes verified database prices and strictly respects company discount boundaries."
      },
      {
        without: "High-intent buyers dropping off when complex technical or custom negotiation is required.",
        with: "Autonomous escalation — AI detects ready-to-buy customers and seamlessly hands over the conversation to a human closer."
      }
    ],
    keyBenefits: [
      { stat: "24/7", label: "Active Availability", desc: "Never miss an after-hours buyer or high-intent weekend lead" },
      { stat: "< 1.2s", label: "Response Speed", desc: "Ultra-fast neural inference on official Meta WhatsApp Cloud API" },
      { stat: "Hinglish", label: "Natural Fluency", desc: "Understands casual Indian mixed English and Hindi text effortlessly" },
      { stat: "Zero", label: "Hallucinated Rates", desc: "Strict database grounding prevents unauthorized pricing or promises" }
    ],
    useCases: [
      {
        title: "E-Commerce & High-SKU Catalogs",
        description: "Recommends products based on buyer budget and preferences, checks live stock, and sends direct payment links.",
        badge: "Sales Conversions"
      },
      {
        title: "Clinics, Consultancies & Service Firms",
        description: "Qualifies client requirements, answers service pricing queries, and schedules calendar appointments.",
        badge: "Appointment Booking"
      },
      {
        title: "Real Estate & Auto Dealerships",
        description: "Captures buyer budget, preferred circle/locality, and buying timeline before alerting senior sales executives.",
        badge: "Lead Triage"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Inbound Message Intent Detection",
        desc: "Customer WhatsApp message is analyzed for language (English/Hinglish), sentiment, and commercial intent.",
        badge: "Intent Classifier"
      },
      {
        step: "02",
        title: "RAG Database Knowledge Retrieval",
        desc: "Semantic retriever pulls matching product details, current stock availability, and verified price books.",
        badge: "Grounding Retriever"
      },
      {
        step: "03",
        title: "Constrained LLM Generation",
        desc: "Groq LLaMA 3.3 70B crafts a friendly, natural response strictly bound by company pricing thresholds.",
        badge: "Groq LLaMA 3.3"
      },
      {
        step: "04",
        title: "Automated CRM Lead Provisioning",
        desc: "New contact is created in your CRM with intent tags, conversation summary, and lead score in under 50ms.",
        badge: "CRM Webhook Sync"
      },
      {
        step: "05",
        title: "Smart Human Agent Escalation",
        desc: "When a customer asks for a human or is ready to make a high-ticket payment, chat transfers to a live rep.",
        badge: "Seamless Handshake"
      }
    ],
    techSpecs: [
      { label: "LLM Engine", value: "Groq LLaMA 3.3 70B (Primary)", detail: "Ultra-fast ~380ms inference with OpenAI GPT-4o-mini Fallback" },
      { label: "Dialect Support", value: "English, Hindi & Hinglish", detail: "Natural understanding of conversational Indian vernacular" },
      { label: "Guardrail Framework", value: "Semantic Price Boundary Locks", detail: "Zero hallucinated discounts or unverified claims" },
      { label: "API Connectivity", value: "Meta Cloud API / Baileys Gateway", detail: "Connects to official green-tick numbers or sovereign lines" },
      { label: "CRM Integration", value: "REST Webhook Dispatcher", detail: "Auto-pushes leads into MongoDB, HubSpot, or custom CRM" }
    ],
    codeSamples: [
      {
        tabTitle: "RAG System Prompt with Guardrails",
        language: "markdown",
        description: "Strict guardrail instructions preventing pricing hallucinations and enforcing human handoff",
        code: `### ROLE & SYSTEM GUARDRAILS:
You are the official VIP Sales Assistant for Techwale.
- LANGUAGE: Reply in the same language as customer (English, Hindi, or Hinglish).
- STRICT PRICING RULE: You must ONLY quote prices retrieved from the verified catalog context. NEVER invent or assume prices.
- DISCOUNT THRESHOLD: Maximum allowed instant discount is 5%. For anything higher, say: "Main aapka chat humare senior manager ko connect kar raha hu jo best deal de sakenge."
- HUMAN HANDOFF TRIGGER: If user says "call me", "talk to human", or "final payment", trigger event: 'ESCALATE_TO_REP'.`
      },
      {
        tabTitle: "Lead Qualification Webhook Payload",
        language: "json",
        description: "Payload sent to CRM when the AI bot qualifies a high-intent customer",
        code: `{
  "event": "ai_lead_qualified",
  "customer": {
    "phone": "+919820055443",
    "name": "Karan Malhotra",
    "intent_level": "HIGH_PURCHASE_INTENT"
  },
  "summary": "Customer interested in 786 ending VIP numbers under ₹25,000 budget for business branding.",
  "recommended_sku": "98200-00786",
  "quoted_price": 24999,
  "action_required": "HUMAN_REPRESENTATIVE_FOLLOW_UP",
  "crm_pipeline_stage": "HOT_LEAD_ASSIGNED"
}`
      }
    ],
    calculatorMetric: {
      title: "After-Hours Inquiries & Lead Capture",
      label: "Monthly After-Hours Chats",
      unit: "Chats",
      min: 100,
      max: 5000,
      step: 50,
      defaultVal: 600,
      calcStat1: (chats) => ({
        value: `+${Math.round(chats * 0.35)} Deals`,
        label: "Estimated Hot Leads Rescued / Mo"
      }),
      calcStat2: (_chats) => ({
        value: `< 2.0s`,
        label: "Instant Night-Time Response"
      }),
      insight: (chats) =>
        `With ${chats} after-hours inquiries, having an autonomous AI agent reply in 2 seconds rescues ~${Math.round(chats * 0.35)} hot leads every month that would otherwise purchase from a competitor by morning.`
    },
    faqs: [
      {
        q: "Does the AI assistant understand natural Hindi and Hinglish?",
        a: "Yes! The bot is specifically fine-tuned for Indian e-commerce conversations. Whether the customer types 'Price kitna hai bhai?', '786 wala number chahiye', or 'Is discount available?', it understands context and replies warmly."
      },
      {
        q: "Can the AI hallucinate wrong prices or promise unauthorized discounts?",
        a: "No. The AI operates within strict Retrieval-Augmented Generation (RAG) guardrails. It can only quote prices retrieved from your live database, and cannot exceed your preset discount thresholds."
      },
      {
        q: "What happens when a customer wants to speak with a human agent?",
        a: "The AI recognizes intent triggers like 'talk to human' or 'call me' and immediately tags the conversation in your shared team inbox, notifying your on-duty sales closers to step in."
      },
      {
        q: "Can we update the bot's knowledge base as our catalog changes?",
        a: "Yes! The bot queries your live database directly, so whenever you add new inventory, change prices, or edit FAQs in the admin dashboard, the AI updates its answers instantly."
      },
      {
        q: "Does it work on our official Meta WhatsApp number?",
        a: "Yes, it integrates directly with your verified Meta WhatsApp Business Cloud API number, operating under your official brand name."
      }
    ]
  },

  // ─── 06. CHROME EXTENSION (SCRAPER & CRM WORKFLOW AUTOMATION) ───
  "browser-extension": {
    painPoints: [
      {
        without: "Staff spending 3–4 hours every day opening 20 tabs and copying competitor prices manually into an Excel sheet.",
        with: "1-Click live price comparison scraper that extracts competitor rates directly into your CRM database."
      },
      {
        without: "Constant copy-pasting customer details from WhatsApp into carrier portals causing typing mistakes and delays.",
        with: "Automated 1-click form autofill that populates carrier activation forms in 1 second with 0 errors."
      },
      {
        without: "Old extensions breaking because Google deprecated Manifest V2 across all Chrome browsers.",
        with: "Built strictly on Google Chrome Manifest V3 with secure background service workers and encrypted API tokens."
      },
      {
        without: "Sales reps negotiating blind without knowing competitor prices or current wholesale dealer rates.",
        with: "Real-time margin overlay injected into the browser showing cost price, competitor price, and profit margin."
      }
    ],
    keyBenefits: [
      { stat: "1-Click", label: "Form Autofill", desc: "Populates complex carrier and dealer portals in under 1 second" },
      { stat: "Manifest V3", label: "Modern Standard", desc: "100% compliant with Google Chrome's latest security architecture" },
      { stat: "3.5 Hrs", label: "Daily Time Saved", desc: "Eliminates repetitive manual copy-pasting for operations staff" },
      { stat: "< 25MB", label: "Lean Memory", desc: "Zero browser slowdown with background service worker architecture" }
    ],
    useCases: [
      {
        title: "E-Commerce Competitor Price Intelligence",
        description: "Scrape competitor prices across Amazon, Flipkart, Croma, and niche portals into your CRM in 1 click.",
        badge: "Price Tracking"
      },
      {
        title: "Telecom Portals & KYC Form Automation",
        description: "Auto-fill subscriber onboarding details, Aadhaar verification fields, and SIM numbers into carrier consoles.",
        badge: "Form Autofill"
      },
      {
        title: "Logistics & Address Dispatch",
        description: "Extract customer shipping details from WhatsApp Web and auto-populate courier shipping labels instantly.",
        badge: "Logistics Sync"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "DOM Mutation Observer",
        desc: "Extension injects a lightweight content script detecting active e-commerce, telecom, or carrier portals.",
        badge: "Smart Detection"
      },
      {
        step: "02",
        title: "Automated Price Extraction",
        desc: "Extracts current product prices, discount percentages, and availability status in under 50ms.",
        badge: "Sub-50ms Scraper"
      },
      {
        step: "03",
        title: "Live Margin Overlay",
        desc: "Injects floating UI widget showing wholesale cost, competitor rates, and profit margin directly on screen.",
        badge: "Margin HUD"
      },
      {
        step: "04",
        title: "1-Click Form Autofill",
        desc: "Pulls customer details from CRM and auto-fills 15+ form fields on carrier portals in 1 click with 0 errors.",
        badge: "Instant Autofill"
      },
      {
        step: "05",
        title: "Encrypted Cloud Sync",
        desc: "Background service worker pushes collected competitive data to your private cloud database.",
        badge: "Encrypted API"
      }
    ],
    techSpecs: [
      { label: "Platform Standard", value: "Google Chrome Manifest V3", detail: "Compatible with Chrome, Microsoft Edge, Brave & Opera" },
      { label: "Memory Overhead", value: "< 25MB RAM", detail: "Zero browser slowdown or background battery drain" },
      { label: "Data Encryption", value: "AES-256 Token Storage", detail: "Encrypted local credentials communicating with HTTPS API" },
      { label: "DOM Selector Engine", value: "Resilient Mutation Observers", detail: "Adapts to minor competitor CSS/HTML layout updates" },
      { label: "Deployment", value: "Private Enterprise .CRX", detail: "Private enterprise distribution or Google Chrome Web Store" }
    ],
    codeSamples: [
      {
        tabTitle: "Manifest V3 Background Service Worker",
        language: "javascript",
        description: "Event-driven service worker handling API communications without persistent memory drain",
        code: `// background.js - Manifest V3 event-driven architecture
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "SYNC_COMPETITOR_PRICE") {
    fetch("https://api.techwale.in/v1/competitor-prices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \`Bearer \${request.apiKey}\`
      },
      body: JSON.stringify(request.payload)
    })
    .then(res => res.json())
    .then(data => sendResponse({ status: "SUCCESS", data }))
    .catch(err => sendResponse({ status: "ERROR", error: err.message }));
    
    return true; // Keep message channel open for async response
  }
});`
      },
      {
        tabTitle: "1-Click Autofill Content Script",
        language: "javascript",
        description: "Content script populating carrier forms from CRM customer payload in 1 click",
        code: `// contentScript.js - Form autofill injector
function autofillCustomerForm(customerData) {
  const fields = {
    "input[name='fullName']": customerData.fullName,
    "input[name='mobileNumber']": customerData.mobileNumber,
    "input[name='alternatePhone']": customerData.alternatePhone,
    "input[name='addressLine1']": customerData.address,
    "input[name='pincode']": customerData.pincode
  };

  Object.entries(fields).forEach(([selector, val]) => {
    const el = document.querySelector(selector);
    if (el && val) {
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
}`
      }
    ],
    calculatorMetric: {
      title: "Data Entry & Price Scraper Labor Savings",
      label: "Items or Forms Handled Daily",
      unit: "Items/Day",
      min: 20,
      max: 1000,
      step: 10,
      defaultVal: 200,
      calcStat1: (items) => ({
        value: `${Math.round(items * 0.025 * 30)} hrs`,
        label: "Manual Typing Hours Saved / Mo"
      }),
      calcStat2: (_items) => ({
        value: `100%`,
        label: "Typo & Data Entry Error Reduction"
      }),
      insight: (items) =>
        `Manually copying ${items} prices or form entries daily consumes ~${(items * 0.025).toFixed(1)} hours every single day. The extension accomplishes this in 1 click, eliminating human typing errors entirely.`
    },
    faqs: [
      {
        q: "Is this extension compliant with Google Chrome's Manifest V3 standard?",
        a: "Yes! The extension is engineered strictly following Google's Manifest V3 specifications using lightweight background service workers, ensuring long-term browser support."
      },
      {
        q: "Can the extension scrape prices from sites that load data with dynamic JavaScript?",
        a: "Yes. It uses DOM Mutation Observers that wait for client-side JavaScript elements to render before extracting prices and attributes."
      },
      {
        q: "Can it auto-fill forms on external carrier or government portals?",
        a: "Yes. You can configure custom field mappings for any portal (e.g. Jio POS, Airtel portal, courier booking sites) to auto-fill customer name, address, and mobile numbers in 1 click."
      },
      {
        q: "How are our company passwords and API tokens protected?",
        a: "API keys are encrypted in Chrome's isolated extension storage with AES-256 encryption. Authentication headers are never exposed to external web pages."
      },
      {
        q: "How is the extension installed across our team's laptops?",
        a: "We provide either a private enterprise installation package (.crx) with automated policy distribution, or a private Chrome Web Store link accessible only by your company's Google accounts."
      }
    ]
  },

  // ─── 07. CHATBOX (SHARED TEAM INBOX PLATFORM) ───
  chatbox: {
    painPoints: [
      {
        without: "High per-agent SaaS subscription fees that aggressively penalize you every time your team grows.",
        with: "Lean per-agent economics and lower per-message rates designed for fast-scaling sales and support teams."
      },
      {
        without: "Staff stepping on each other's toes and sending conflicting responses to the same customer simultaneously.",
        with: "Real-time collision detection showing live typing indicators and badge alerts when a colleague is viewing a chat."
      },
      {
        without: "No internal collaboration channel, forcing staff to screenshot WhatsApp chats and discuss on Slack or external groups.",
        with: "Built-in private internal notes and dedicated team chat groups (#General, #SalesClosers) right inside the inbox."
      },
      {
        without: "Losing incoming leads because chats sit unassigned during busy promotional campaigns.",
        with: "Automated round-robin lead routing and department triage (Sales, Support, Accounts) distributing chats instantly."
      },
      {
        without: "Third-party WhatsApp software marking up Meta's official conversation charges by 20% to 50%.",
        with: "Direct Meta Cloud API billing with 0% markup. Replies inside the 24-hour customer service window stay free."
      }
    ],
    keyBenefits: [
      { stat: "50+ Staff", label: "Concurrent Agents", desc: "Entire team works from a single verified WhatsApp number simultaneously" },
      { stat: "₹1.6L/yr", label: "Average Savings", desc: "Eliminates per-seat licensing penalties charged by traditional SaaS" },
      { stat: "Meta Cloud", label: "Official API", desc: "Verified Meta Cloud API onboarding with green-tick assistance and high throughput" },
      { stat: "Sub-50ms", label: "Webhook Sync", desc: "Instant automated push of customer inquiries and contacts to your CRM database" }
    ],
    useCases: [
      {
        title: "E-commerce & D2C Brands",
        description: "Abandoned cart recovery, COD order confirmation, order and delivery updates, and festive sale broadcasts on WhatsApp.",
        badge: "E-commerce"
      },
      {
        title: "Real Estate",
        description: "Capture property enquiries from Click-to-WhatsApp ads, share brochures and book site visits from one shared number.",
        badge: "Real Estate"
      },
      {
        title: "Education & Coaching",
        description: "Answer admission enquiries, send fee reminders and share class updates with students and parents.",
        badge: "Education"
      },
      {
        title: "Omnichannel Customer Support & Sales",
        description: "Handle incoming customer queries across WhatsApp, email, and live website chat in a single unified dashboard.",
        badge: "Customer Care"
      },
      {
        title: "Sales Broadcasts & Promo Campaigns",
        description: "Run official Meta-approved template broadcasts to segmented customer lists with live delivery analytics.",
        badge: "Revenue Growth"
      },
      {
        title: "Multi-Department Operations Triage",
        description: "Route technical queries to support, payment questions to accounts, and high-value inquiries to senior closers.",
        badge: "Department Triage"
      }
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Meta Cloud API Handshake",
        desc: "Official Meta WhatsApp Business Cloud API connected directly to your dedicated sovereign instance.",
        badge: "Official Meta API"
      },
      {
        step: "02",
        title: "Smart Department Triage",
        desc: "Incoming chats automatically tagged and routed to Sales, Verification, or Accounts teams via round-robin rules.",
        badge: "Auto Routing"
      },
      {
        step: "03",
        title: "Collision-Free Multi-Agent Chat",
        desc: "50+ agents respond simultaneously from separate computers with live typing alerts preventing duplicate replies.",
        badge: "Collision Detection"
      },
      {
        step: "04",
        title: "Internal Notes & Team Groups",
        desc: "Agents coordinate privately inside tickets or chat in team groups (#Sales, #Escalations) without customer visibility.",
        badge: "Private Notes"
      },
      {
        step: "05",
        title: "Real-Time CRM Synchronization",
        desc: "Sub-50ms webhooks push customer details, message history, and tags into your private database.",
        badge: "Sub-50ms Webhook"
      }
    ],
    techSpecs: [
      { label: "Core Architecture", value: "Dockerized Multi-Tenant Engine", detail: "Built on high-performance message processing architecture" },
      { label: "Asynchronous Queue", value: "Redis + Sidekiq Workers", detail: "Sub-50ms message queue processing during high broadcast spikes" },
      { label: "Database", value: "PostgreSQL with Citus Indexing", detail: "Scales to millions of historical customer chat threads easily" },
      { label: "Meta API Version", value: "Meta Graph Cloud API v21.0", detail: "Latest official Meta Cloud API with high message throughput" },
      { label: "Whitelabeling", value: "Custom Subdomain & Branding", detail: "Deploy on chat.yourcompany.com with your logo and colors" }
    ],
    codeSamples: [
      {
        tabTitle: "Incoming Message Webhook",
        language: "json",
        description: "Payload dispatched automatically by ChatBox to your CRM when a customer sends a message",
        code: `{
  "event": "message_created",
  "id": 1092,
  "content": "Hi, I want to book a product demo for 15 sales reps",
  "created_at": "2026-11-02T11:45:00Z",
  "message_type": "incoming",
  "sender": {
    "id": 58,
    "name": "Amit Patel",
    "phone_number": "+919876543210"
  },
  "conversation": {
    "id": 24,
    "status": "open",
    "channel": "Channel::Whatsapp",
    "assigned_agent": "Rahul M."
  }
}`
      },
      {
        tabTitle: "Outbound API Message Dispatch",
        language: "javascript",
        description: "REST API call to send automated notifications or template messages to customers",
        code: `// Send automated WhatsApp notification from your backend
const response = await fetch("https://chat.yourcompany.com/api/v1/accounts/1/conversations/24/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "api_access_token": process.env.CHATBOX_API_KEY
  },
  body: JSON.stringify({
    content: "Your order #9042 has been confirmed! Our team will dispatch shortly.",
    message_type: "outgoing"
  })
});`
      }
    ],
    calculatorMetric: {
      title: "Agent Seat Cost & Per-User Savings",
      label: "Support & Sales Agents",
      unit: "Agents",
      min: 3,
      max: 50,
      step: 1,
      defaultVal: 12,
      calcStat1: (agents) => ({
        value: `₹${((agents * 1200) - 1299).toLocaleString("en-IN")}/mo`,
        label: "Net Monthly Seat Savings"
      }),
      calcStat2: (agents) => ({
        value: `₹${(((agents * 1200) - 1299) * 12).toLocaleString("en-IN")}/yr`,
        label: "Annual Bottom-Line Savings"
      }),
      insight: (_agents) =>
        `Standard WhatsApp SaaS platforms charge heavy increments for each additional agent. ChatBox delivers lean per-agent pricing and lower per-message rates, saving your business significantly as your team expands.`
    },
    faqs: [
      {
        q: "What is ChatBox and how is it different from normal WhatsApp Web?",
        a: "Normal WhatsApp Web only allows limited linked devices, has no team collision detection, no lead assignment, and no private internal notes. ChatBox is an enterprise-grade shared inbox where 50+ staff members can log in simultaneously, get assigned specific tickets, leave internal notes, and manage customer conversations professionally."
      },
      {
        q: "How does ChatBox's pricing compare as our team expands?",
        a: "ChatBox is built with lean per-agent economics and lower per-message rates than traditional platforms, ensuring your communication stack scales affordably without exorbitant seat-penalties."
      },
      {
        q: "What is the WhatsApp Business API?",
        a: "The WhatsApp Business API (WhatsApp Cloud API) is Meta's official platform for businesses to message customers at scale. Unlike the WhatsApp Business app, it lets many agents reply from one number, send bulk broadcasts to opted-in customers, automate replies and connect to your CRM. ChatBox gives you the API plus a ready shared team inbox."
      },
      {
        q: "How is the WhatsApp Business API different from the WhatsApp Business app?",
        a: "The WhatsApp Business app runs on one phone with a few linked devices and has no proper team features. The WhatsApp Business API has no device limit, supports unlimited agents, bulk broadcast campaigns, automation, chat assignment, analytics and integrations. It is the option for teams that handle many customer chats every day."
      },
      {
        q: "How much does the WhatsApp Business API cost?",
        a: "There are two parts. Meta charges for template messages by category (marketing, utility and authentication) at its official India rates, and replies within 24 hours of a customer's message are free. ChatBox adds one flat plan price (₹699/month for 2 agents, ₹1,299 for 5, ₹2,199 for 15), with 0% markup on Meta charges and no per-user fees."
      },
      {
        q: "How do I get the WhatsApp green tick?",
        a: "The green tick (verified business badge, now shown as Meta Verified for some accounts) is granted by Meta to notable, verified businesses. We complete your Meta business verification, set up your official WhatsApp API number and prepare and submit the green tick application for you. Approval is decided by Meta."
      },
      {
        q: "Can I use my existing WhatsApp number with the API?",
        a: "Yes. Your current number can be moved to the WhatsApp Business API. We guide you through the migration so you keep the same number customers already know."
      },
      {
        q: "Can we send bulk broadcast messages to our customers?",
        a: "Yes! You can upload customer segments and send official Meta-approved template broadcasts with 100% compliance, complete with delivery and read receipt analytics."
      },
      {
        q: "Can ChatBox integrate with our existing CRM or database?",
        a: "Yes! ChatBox fires instant webhooks on every incoming message and contact creation, enabling automatic two-way synchronization with any custom CRM, MongoDB, PostgreSQL, or Google Sheets."
      },
      {
        q: "Do I need customer consent to send WhatsApp broadcasts?",
        a: "Yes. WhatsApp requires customers to opt in before you send them marketing messages. ChatBox lets you tag opted-in contacts, build segments and send only Meta-approved templates, which keeps your number's quality rating healthy."
      },
      {
        q: "Can I recover abandoned carts and confirm COD orders on WhatsApp?",
        a: "Yes. Your store or website can call the ChatBox API to send abandoned cart reminders, COD confirmation messages, order confirmations and shipping updates on WhatsApp. Customer replies land in the shared team inbox."
      },
      {
        q: "Does ChatBox work with Click-to-WhatsApp ads?",
        a: "Yes. When someone taps your Facebook or Instagram Click-to-WhatsApp ad, the chat opens on your ChatBox number and appears in the shared inbox so your sales team can reply right away."
      },
      {
        q: "How are incoming chats routed among team members?",
        a: "You can set up automatic round-robin assignment so incoming chats rotate evenly among on-duty agents, or route by department (Sales, Verification, Support) based on user tags."
      }
    ]
  }
};
