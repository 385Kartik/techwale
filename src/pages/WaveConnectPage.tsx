import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  Users,
  Zap,
  Shield,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Lock,
  Globe,
  Bot,
  Workflow,
  ShoppingBag,
  GraduationCap,
  Building2,
  Stethoscope,
  Truck,
  HelpCircle,
  MessageCircle,
  AlertTriangle,
  Clock,
  Check,
  Send,
  ExternalLink,
  Layers,
  BarChart3,
  FileText,
  Database,
  ShieldCheck,
  Search,
  Radio,
  Target,
  Briefcase,
  Car,
  Coins
} from "lucide-react";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";

export const WaveConnectPage: React.FC = () => {
  // ─── STATE FOR GALLABOX-STYLE LIFECYCLE TABS ───
  const [activeLifecycleStage, setActiveLifecycleStage] = useState<
    "capture" | "qualify" | "close" | "nurture"
  >("close");

  // ─── STATE FOR VISUAL UI WALKTHROUGH ("KAHA PAR JAAKE KYA HOTA HAI") ───
  const [activeScreenTab, setActiveScreenTab] = useState<
    | "inbox"
    | "private-notes"
    | "team-groups"
    | "contacts"
    | "reports"
    | "broadcasts"
    | "channels"
    | "automation"
    | "canned"
  >("inbox");

  // ─── STATE FOR INDUSTRY SOLUTIONS ───
  const [activeIndustry, setActiveIndustry] = useState<
    | "real-estate"
    | "ecommerce"
    | "education"
    | "healthcare"
    | "finance"
    | "logistics"
    | "automotive"
    | "services"
  >("real-estate");

  // ─── STATE FOR PRICING CALCULATOR (ANNUAL SAVINGS) ───
  const [agentCount, setAgentCount] = useState<number>(10);
  const [monthlyConvos, setMonthlyConvos] = useState<number>(5000);

  // Per-seat base cost comparison
  const standardPlatformCost =
    agentCount <= 3 ? 3499 * 12 : (3499 + (agentCount - 3) * 1499) * 12;
  const standardConversationCost = monthlyConvos * 1.35 * 12;
  const totalStandardAnnualCost = Math.round(
    standardPlatformCost + standardConversationCost
  );

  // WaveConnect Sovereign Cost
  const waveConnectCost = 2199 * 12;
  const billableConvos = Math.max(0, monthlyConvos - 1000);
  const waveConnectConversationCost = billableConvos * 0.92 * 12;
  const totalWaveConnectAnnualCost = Math.round(
    waveConnectCost + waveConnectConversationCost
  );

  const annualSavings = Math.max(
    0,
    totalStandardAnnualCost - totalWaveConnectAnnualCost
  );
  const savingsPercent = Math.round(
    (annualSavings / totalStandardAnnualCost) * 100
  );

  // ─── DATA: THE 4-STAGE CUSTOMER JOURNEY (GALLABOX FRAMEWORK) ───
  const lifecycleStages = [
    {
      id: "capture",
      number: "01",
      title: "Capture Leads",
      tagline: "Turn Ad Clicks & Footfall Into Direct Inbound WhatsApp Chats",
      icon: Target,
      color: "from-blue-500 to-indigo-600",
      accentBg: "bg-blue-50 text-blue-700 border-blue-200",
      description:
        "Every lead lost between your website and sales rep is lost revenue. WaveConnect gives you instant click-to-WhatsApp funnels that channel every high-intent buyer straight into your team inbox in 1 tap.",
      capabilities: [
        {
          title: "Click-to-WhatsApp Meta Ads",
          desc: "Connect Instagram & Facebook ad campaigns straight into WaveConnect with zero drop-off.",
          badge: "Instant Sync"
        },
        {
          title: "Dynamic WhatsApp QR Codes",
          desc: "Generate scannable QR codes for product packaging, storefronts, and printed brochures.",
          badge: "In-Store & Print"
        },
        {
          title: "Website Live Chat Widget",
          desc: "Add a high-speed floating WhatsApp button on your website that routes visitors instantly.",
          badge: "Web Storefront"
        },
        {
          title: "Smart wa.me Link Generator",
          desc: "Create pre-filled WhatsApp links with custom intent codes like 'Interested in Luxury Villa'.",
          badge: "Social Links"
        }
      ],
      previewImg: "/showcase/waveconnect/06-settings-whatsapp-channels.png",
      uiPath: "Settings → Inboxes → Meta Cloud API Inbound Webhooks"
    },
    {
      id: "qualify",
      number: "02",
      title: "Qualify & Route",
      tagline: "Instant Round-Robin & Department Triage in Sub-400ms",
      icon: Workflow,
      color: "from-amber-500 to-orange-600",
      accentBg: "bg-amber-50 text-amber-700 border-amber-200",
      description:
        "Never leave a hot buyer waiting on hold. As soon as a message arrives, WaveConnect auto-assigns it to active sales reps via round-robin, detects buyer intent, and tags the ticket with zero manual intervention.",
      capabilities: [
        {
          title: "Round-Robin Load Balancer",
          desc: "Evenly distributes incoming chats across sales reps so everyone has balanced queues.",
          badge: "Zero Overload"
        },
        {
          title: "Keyword & Department Routing",
          desc: "Automatically sends 'Pricing' to Sales, 'Issues' to Support, and 'Invoice' to Accounts.",
          badge: "Smart Triage"
        },
        {
          title: "Out-of-Office SLA Fallback",
          desc: "Auto-replies warmly after 8 PM and priority-escalates to the morning shift at 9:30 AM.",
          badge: "24/7 Retention"
        },
        {
          title: "Automated Ticket Triage",
          desc: "Classify incoming conversations as Open, Pending Customer Reply, or Resolved.",
          badge: "Clean Pipeline"
        }
      ],
      previewImg: "/showcase/waveconnect/08-settings-automation-rules.png",
      uiPath: "Settings → Automation Rules → Event: Conversation Created → Action: Assign Team"
    },
    {
      id: "close",
      number: "03",
      title: "Close Deals & Support",
      tagline: "50+ Staff on 1 Number with Private Notes & Collision Shield",
      icon: MessageSquare,
      color: "from-emerald-500 to-teal-600",
      accentBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
      description:
        "The flagship sovereign workspace. Your entire sales & support staff chats simultaneously from one official WhatsApp Business number with internal private notes, colleague tagging, and collision warnings.",
      capabilities: [
        {
          title: "Unified Multi-Agent Inbox",
          desc: "50+ team members login simultaneously from their computers without needing the physical phone.",
          badge: "No Phone Passing"
        },
        {
          title: "Yellow Internal Private Notes",
          desc: "Tag teammates (@Kartik) inside the chat thread to discuss discounts without the customer seeing.",
          badge: "100% Confidential"
        },
        {
          title: "Typing Collision Shield",
          desc: "Live avatar indicators show when a colleague is already typing so two reps never reply twice.",
          badge: "Zero Confusion"
        },
        {
          title: "Instant Canned Shortcuts (/)",
          desc: "Type /pricing or /bank to insert pre-approved proposals, catalog PDFs, and bank UPI details in 1s.",
          badge: "10x Reply Speed"
        }
      ],
      previewImg: "/showcase/waveconnect/01-active-ticket-thread.png",
      uiPath: "Conversations → Active Ticket → Reply vs Private Note"
    },
    {
      id: "nurture",
      number: "04",
      title: "Nurture & Scale",
      tagline: "Official Meta Broadcasts & Transparent Cloud Billing Engine",
      icon: Radio,
      color: "from-purple-500 to-indigo-600",
      accentBg: "bg-purple-50 text-purple-700 border-purple-200",
      description:
        "Drive massive repeat orders with official Meta-approved template broadcasts. Track delivery metrics, analyze agent response times, and pay direct wholesale Meta rates with 1,000 free monthly conversations.",
      capabilities: [
        {
          title: "Official Meta Bulk Broadcasts",
          desc: "Send personalized offers ({{1}} = First Name) to thousands of opt-in buyers with 0 ban risk.",
          badge: "Meta Verified"
        },
        {
          title: "Customer CRM & Custom Attributes",
          desc: "Tag VIP buyers, track lifetime order volume, and filter contacts by region or budget.",
          badge: "Built-In CRM"
        },
        {
          title: "Live Heatmaps & CSAT Analytics",
          desc: "Hourly conversation traffic graphs, first response SLAs, and agent resolution ratings.",
          badge: "Full Transparency"
        },
        {
          title: "Direct Meta Billing Engine",
          desc: "Official wholesale pass-through + 1,000 free monthly service conversations passed directly to you.",
          badge: "Save 57%"
        }
      ],
      previewImg: "/showcase/waveconnect/03-reports-analytics-overview.png",
      uiPath: "Left Sidebar → Broadcasts & Reports → Meta Billing Engine"
    }
  ];

  // ─── DATA: THE 9 REAL UI WALKTHROUGH SCREENS ("KAHA PAR JAAKE KYA HOTA HAI") ───
  const uiScreens = [
    {
      id: "inbox",
      title: "Shared Multi-Agent Team Inbox",
      navPill: "01. Shared Inbox",
      location: "Left Sidebar → Conversations → All Chats / Unassigned",
      screenshot: "/showcase/waveconnect/01-active-ticket-thread.png",
      badge: "Real Production Console",
      summary:
        "Where your entire team logs in daily. Staff sees all customer WhatsApp conversations across the company in one unified 3-pane workstation.",
      whatHappens: [
        "Inbound WhatsApp messages land instantly in the 'Unassigned' queue with sub-50ms latency.",
        "Any logged-in sales executive clicks a conversation to claim it, moving it to 'Mine' with 1 click.",
        "Status triage tabs (Open, Pending, Resolved) keep the team inbox at inbox-zero every evening.",
        "Live typing indicators notify you when another agent is reviewing or replying to the same ticket."
      ],
      controls: [
        "Queue Filters: Mine, Unassigned, All Conversations",
        "Ticket Status: 1-Click Open / Pending / Resolve triage",
        "Agent Assignment Dropdown: Reassign to senior closers instantly",
        "Real-Time Search: Filter by phone (+91), customer name, or keyword"
      ]
    },
    {
      id: "private-notes",
      title: "Private Staff Notes & Internal Chat",
      navPill: "02. Private Notes",
      location: "Message Composer → Click 'Private Note' tab (Lock Icon)",
      screenshot: "/showcase/waveconnect/01-active-ticket-thread.png",
      badge: "100% Confidential to Staff",
      summary:
        "Allows sales agents and managers to collaborate, approve custom discounts, and leave audit remarks inside customer tickets without the customer ever seeing them.",
      whatHappens: [
        "The message composer background turns warm yellow with a distinct padlock icon indicating Private Note mode.",
        "Type notes like 'Customer requested ₹15,000 quote for 50 SIMs. Approved if booked by 5 PM.'",
        "Tag team members using @mention (e.g. @Kartik) to notify a senior manager directly for instant deal sign-off.",
        "When sent, the note appears with a yellow background and padlock in the internal chat log, completely invisible to WhatsApp."
      ],
      controls: [
        "One-click switch between Public Reply (White) and Private Note (Yellow)",
        "@mention support with auto-suggest for logged-in agents",
        "Time-stamped audit record showing author name and role",
        "Full conversation history retention including all historical notes"
      ]
    },
    {
      id: "team-groups",
      title: "Internal Team Groups & Office Rooms",
      navPill: "03. Team Groups",
      location: "Left Sidebar → Settings → Teams & Agents",
      screenshot: "/showcase/waveconnect/07-settings-team-agents.png",
      badge: "Built-In Department Triage",
      summary:
        "Built right into the sidebar so your sales and support agents don't have to switch back and forth between Slack, WhatsApp groups, or phone calls.",
      whatHappens: [
        "Create dedicated departmental rooms like '#General Office', '#Sales Closers', or '#Urgent Escalations'.",
        "All company staff members can chat, share files up to 10MB, and send emoji reactions (@Kartik Parmar, @TechWale Demo).",
        "Discuss company announcements, daily sales targets, and stock availability in real-time.",
        "Zero subscription fees for Slack, Microsoft Teams, or external collaboration software."
      ],
      controls: [
        "Multi-Tenant Group Chat with persistent SQLite/Postgres storage",
        "Quick teammate tagging pills (@Kartik Parmar, @TechWale Demo)",
        "Document & Media attachment support up to 10MB",
        "Emoji reaction bar (👍, ✅, 🔥, ❤️, 🙏, 🎉)"
      ]
    },
    {
      id: "contacts",
      title: "Customer CRM & Contact Directory",
      navPill: "04. Contacts CRM",
      location: "Left Sidebar → Contacts → All Contacts / Active",
      screenshot: "/showcase/waveconnect/02-contacts-crm-directory.png",
      badge: "Sovereign Customer DB",
      summary:
        "A centralized, searchable contact directory of every customer and lead who has ever interacted with your official WhatsApp number.",
      whatHappens: [
        "Automatically captures customer name, verified phone number (+91), email, and city from WhatsApp profile.",
        "Search in 0.1 seconds across tens of thousands of contacts by name, digits, company, or custom tags.",
        "Click any contact to inspect their entire historical conversation log across all departments.",
        "Export contact lists to Excel or sync in real-time with your custom CRM via automated webhooks."
      ],
      controls: [
        "Instant global search bar with phone number normalization",
        "+ Add Contact manual button for offline leads and walk-in buyers",
        "Direct 'Message' button to initiate an outbound conversation",
        "Custom Attributes integration (VIP tier, GSTIN, city, lead source)"
      ]
    },
    {
      id: "reports",
      title: "Reports, Heatmaps & Meta Billing Engine",
      navPill: "05. Reports & Billing",
      location: "Left Sidebar → Reports → Overview / Conversations / Agents",
      screenshot: "/showcase/waveconnect/03-reports-analytics-overview.png",
      badge: "Real Heatmaps & Billing Engine",
      summary:
        "High-definition operational visibility. Includes the official WaveConnect WhatsApp Meta Billing Engine with wholesale pricing pass-through and hourly traffic heatmaps.",
      whatHappens: [
        "Top banner monitors the official Meta Cloud API usage, delivery metrics, and transparent margin billing.",
        "View 7-day 24-hour Conversation Traffic Heatmaps to pinpoint peak customer inquiry hours and schedule shifts.",
        "Track live agent presence: who is currently Online, Busy on a chat, or Offline.",
        "Measure First Response Time SLA and Resolution Speed across all departments with exportable CSVs."
      ],
      controls: [
        "Meta Billing Dashboard launcher with 15% wholesale transparent markup",
        "24-Hour x 7-Day heatmap visualization of WhatsApp traffic spikes",
        "Sub-reports: Conversations, Agents, Labels, Inboxes, Teams, CSAT, SLA, Bots",
        "Live status indicators tracking online agents in real-time"
      ]
    },
    {
      id: "broadcasts",
      title: "WhatsApp Campaigns & Bulk Broadcasts",
      navPill: "06. Broadcasts",
      location: "Left Sidebar → Broadcasts / Campaigns → '+ New Campaign'",
      screenshot: "/showcase/waveconnect/05-whatsapp-campaigns-broadcast.png",
      badge: "0 Ban Risk Meta Cloud API",
      summary:
        "Run high-converting mass broadcasts to tens of thousands of opt-in customers with personalized variables ({{1}} = First Name) using official Meta WhatsApp templates.",
      whatHappens: [
        "Create promotional, utility, or authentication campaigns approved directly by Meta.",
        "Select your target contact audience segment or upload a filtered CSV of customer phone numbers.",
        "Schedule broadcasts for festive sales, new product drops, or urgent payment reminders.",
        "Monitor delivery rate, open rate, read receipts, and direct reply conversions live as messages send."
      ],
      controls: [
        "+ New Campaign setup wizard with pre-approved Meta template picker",
        "Dynamic parameter mapping (e.g. {{1}} = First Name, {{2}} = Offer Code)",
        "Audience segment filtering by tags (e.g. 'VIP Buyers', 'North Region')",
        "Live delivery status tracking with failure diagnostics"
      ]
    },
    {
      id: "channels",
      title: "WhatsApp Inboxes & Multi-Team Routing",
      navPill: "07. Inboxes & Channels",
      location: "Left Sidebar → Settings → Inboxes & Agents",
      screenshot: "/showcase/waveconnect/06-settings-whatsapp-channels.png",
      badge: "Omni-Channel Configuration",
      summary:
        "Where business owners manage official Meta WhatsApp numbers, website live chat widgets, and team staff permissions.",
      whatHappens: [
        "Add one or multiple official WhatsApp Business API numbers to your WaveConnect workspace.",
        "Invite staff members via email and assign them either 'Administrator' or 'Agent' privileges.",
        "Segregate inboxes by department so support agents cannot view sensitive high-ticket sales negotiations.",
        "Configure automatic greeting messages and business profile details directly."
      ],
      controls: [
        "+ Add Inbox button supporting Meta WhatsApp Cloud API, Web Chat, and Email",
        "Role-based access isolation preventing unauthorized data exports",
        "Webhook endpoint configuration for external CRM sync",
        "Multi-language canned greeting configuration"
      ]
    },
    {
      id: "automation",
      title: "SLA Automation Rules & Workflow Triggers",
      navPill: "08. Automation Rules",
      location: "Left Sidebar → Settings → Automation",
      screenshot: "/showcase/waveconnect/08-settings-automation-rules.png",
      badge: "Automated Lead Actions",
      summary:
        "Set powerful if-this-then-that automation rules that run on every incoming WhatsApp message with sub-400ms speed.",
      whatHappens: [
        "Trigger: When conversation created AND message contains keyword 'Price' or 'Quote'.",
        "Action: Add label 'Hot Lead' AND assign round-robin to Sales Closer team AND send alert.",
        "Trigger: When message received outside office hours (8 PM - 9 AM).",
        "Action: Send warm after-hours WhatsApp reply and mark ticket priority as Urgent."
      ],
      controls: [
        "Event Triggers: Conversation Created, Message Created, Conversation Updated",
        "Condition Builder: Keyword matching, Sender Phone filter, Attribute checks",
        "Automated Actions: Assign Team, Assign Agent, Add Labels, Send Canned Reply",
        "Webhook dispatch to custom internal servers on state change"
      ]
    },
    {
      id: "canned",
      title: "Canned Responses & Instant '/' Shortcuts",
      navPill: "09. Canned Shortcuts",
      location: "Left Sidebar → Settings → Canned Responses & Macros",
      screenshot: "/showcase/waveconnect/09-settings-canned-responses.png",
      badge: "Instant 10x Velocity",
      summary:
        "Eliminate repetitive typing. Agents type '/' followed by a keyword to drop entire formatted pricing lists, bank UPI details, and PDF links in 1 millisecond.",
      whatHappens: [
        "Create shared response snippets with memorable shortcuts like '/bank', '/pricing', '/catalog', or '/onboarding'.",
        "In any chat, typing '/' pops up an auto-complete dropdown list of matching approved templates.",
        "Staff never copy-paste wrong bank account numbers, outdated pricing, or typos to clients.",
        "Supports 1-Click Action Macros: send a pre-filled proposal, apply 'Proposal Sent' label, and move status to Pending simultaneously."
      ],
      controls: [
        "Shortcut trigger manager with search and category tags",
        "Rich text snippet formatting with dynamic placeholder variables",
        "Macro action sequencer combining message + tag + status change",
        "Shared company-wide vs private personal shortcuts"
      ]
    }
  ];

  // ─── DATA: SOLUTIONS BY INDUSTRY (GALLABOX MEGA-MENU MATRIX) ───
  const industrySolutions = [
    {
      id: "real-estate",
      name: "Real Estate & Builders",
      icon: Building2,
      subtitle: "Property Brochures, Site Visit Bookings & Agent Routing",
      stat: "4.2x Faster",
      statLabel: "Lead Response Time",
      points: [
        "Click-to-WhatsApp Ads from Meta direct high-intent property buyers into the shared inbox.",
        "1-Click dispatch of luxury floor plans, video walkthroughs, and PDF brochures.",
        "Round-robin assigns inquiries to regional site managers (e.g. Bandra Team vs Gurgaon Team).",
        "Automated WhatsApp reminders sent 2 hours before scheduled site visits to eliminate no-shows."
      ]
    },
    {
      id: "ecommerce",
      name: "E-Commerce & Retail",
      icon: ShoppingBag,
      subtitle: "Order Confirmations, COD Verification & Cart Recovery",
      stat: "38% Lift",
      statLabel: "Abandoned Cart Recovery",
      points: [
        "Send instant WhatsApp COD confirmation buttons to reduce fake order returns (RTO).",
        "Automated order dispatch alerts with live courier tracking links (Shiprocket/Delhivery).",
        "Customer support agents handle refund, exchange, and size queries from 1 shared phone.",
        "Broadcast festival sale catalogs and exclusive discount coupons to repeat buyers."
      ]
    },
    {
      id: "education",
      name: "Education & Coaching",
      icon: GraduationCap,
      subtitle: "Admissions on Autopilot, Fee Reminders & Batch Alerts",
      stat: "92% Open",
      statLabel: "Notice & Fee Rate",
      points: [
        "Students & parents scan QR codes at campus/events to get immediate syllabus PDFs.",
        "Counselors use Private Notes to record student academic interests and budget constraints.",
        "Automated fee payment reminders with UPI QR codes sent 3 days before due date.",
        "Broadcast exam timetable revisions, lecture batch changes, and admission deadlines."
      ]
    },
    {
      id: "healthcare",
      name: "Healthcare & Clinics",
      icon: Stethoscope,
      subtitle: "Doctor Appointments, Lab Report Dispatch & Follow-Ups",
      stat: "100% Private",
      statLabel: "HIPAA / Encrypted Data",
      points: [
        "Patients book and reschedule clinic consultation slots directly over interactive WhatsApp.",
        "Automated dispatch of diagnostic lab test PDF reports as soon as generated.",
        "Pre-consultation checklist instructions (e.g. 8-hour fasting requirement) delivered on WhatsApp.",
        "Private internal notes between doctors and reception desk regarding patient history."
      ]
    },
    {
      id: "finance",
      name: "Finance & Brokerages",
      icon: Coins,
      subtitle: "Deal Pricing, Portfolio Alerts & Client KYC Collection",
      stat: "Sub-25s",
      statLabel: "Live Quote SLA",
      points: [
        "Brokers and traders share live market prices and deal sheets with instant canned shortcuts (/quote).",
        "Collect client KYC documents (PAN, Aadhaar, bank statements) directly inside WhatsApp.",
        "All client interactions archived permanently for financial regulatory compliance audits.",
        "Zero per-seat licensing allows entire trading desks of 30+ brokers to operate concurrently."
      ]
    },
    {
      id: "logistics",
      name: "Logistics & Transport",
      icon: Truck,
      subtitle: "Live Vehicle Tracking, Driver Dispatch & Proof of Delivery",
      stat: "65% Drop",
      statLabel: "Where-is-My-Truck Calls",
      points: [
        "Dispatch drivers and field fleet operators from central dispatch console.",
        "Customers receive automatic trip start and estimated time of arrival (ETA) WhatsApp alerts.",
        "Drivers upload signed Proof of Delivery (POD) photos directly into the ticket thread.",
        "Department routing separates commercial freight billing from operational transit queries."
      ]
    },
    {
      id: "automotive",
      name: "Automotive Dealerships",
      icon: Car,
      subtitle: "Test Drive Scheduling, Service Reminders & Trade-Ins",
      stat: "3.5x Bookings",
      statLabel: "Test Drive Conversion",
      points: [
        "Showroom visitors scan QR codes next to car models to view full tech specifications.",
        "Instant test drive booking workflow with automated calendar invites to sales reps.",
        "Periodic car service maintenance alerts sent every 6 months with pre-booked slots.",
        "Exchange valuation estimates delivered over chat before customer visits showroom."
      ]
    },
    {
      id: "services",
      name: "Professional Agencies",
      icon: Briefcase,
      subtitle: "Client Onboarding, Project Updates & Retainer Billing",
      stat: "Zero Missed",
      statLabel: "VIP Client Tickets",
      points: [
        "Eliminate messy personal WhatsApp chats with clients — all communications stay in company hands.",
        "Staff collaborate in internal Team Groups before replying to high-value client briefs.",
        "Automated monthly invoice and GST statement delivery straight to client finance heads.",
        "Collision Shield stops two account managers from sending contradictory client answers."
      ]
    }
  ];

  // ─── DATA: SOLUTIONS BY TEAM (GALLABOX FRAMEWORK) ───
  const teamSolutions = [
    {
      id: "sales",
      title: "For Sales Closers",
      icon: Target,
      badge: "High Velocity",
      description:
        "Close deals 3x faster with 25-second first response times, instant pricing shortcuts, and private managerial advice right in the chat.",
      deliverables: [
        "Instant round-robin lead assignment",
        "Canned proposals & pricing shortcuts (/pricing)",
        "Internal private notes for senior deal coaching",
        "Lead status tagging (Hot, Warm, Follow-up)"
      ]
    },
    {
      id: "support",
      title: "For Support Specialists",
      icon: Users,
      badge: "Inbox Zero",
      description:
        "Transform messy customer inquiries into an organized queue with 1-click status triage, collision warnings, and automated routing.",
      deliverables: [
        "Shared triage: Open, Pending, Resolved",
        "Typing collision shield preventing duplicate replies",
        "Full conversation history & media vault",
        "First Response SLA and CSAT rating metrics"
      ]
    },
    {
      id: "marketing",
      title: "For Marketing Managers",
      icon: Radio,
      badge: "Meta Verified",
      description:
        "Drive massive repeat sales with official Meta WhatsApp broadcasts, Click-to-WhatsApp ad attribution, and delivery metrics.",
      deliverables: [
        "Official Meta template broadcast engine (0 ban risk)",
        "Personalized variables ({{1}} = First Name)",
        "Audience segment filtering by custom tags",
        "Live read receipts and conversation analytics"
      ]
    },
    {
      id: "leadership",
      title: "For Business Owners",
      icon: ShieldCheck,
      badge: "Complete Oversight",
      description:
        "Maintain 100% sovereignty over customer relationships. Staff never take client chats to personal phones, and all data is securely yours.",
      deliverables: [
        "Company owns the official verified WhatsApp number",
        "Zero per-agent licensing fees — flat predictable billing",
        "Live traffic heatmaps & staff workload audit trails",
        "Dedicated isolated Docker deployment on your cloud"
      ]
    }
  ];

  const currentUiScreen =
    uiScreens.find((s) => s.id === activeScreenTab) || uiScreens[0];
  const currentIndustry =
    industrySolutions.find((i) => i.id === activeIndustry) ||
    industrySolutions[0];

  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-orange-500 selection:text-white font-sans pb-32 overflow-hidden">
      {/* ─── AMBIENT WARM ORANGE GLOWS ─── */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-orange-500/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-amber-500/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-3/4 left-1/3 w-[600px] h-[600px] bg-orange-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/30 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-6 max-w-4xl mx-auto flex flex-col items-center">
          {/* Eyebrow Pill with Official WaveConnect Logo */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-orange-200/90 shadow-2xs text-xs font-semibold text-slate-800">
            <img
              src="/brand/waveconnect-logo.png"
              alt="WaveConnect"
              className="w-5 h-5 object-contain rounded-xs"
            />
            <span className="font-bold text-slate-900">WaveConnect</span>
            <span className="text-slate-300">·</span>
            <span>Official Meta Cloud API Multi-Agent CRM</span>
          </div>

          {/* Master Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Turn{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-sm shadow-xs">
              WhatsApp
            </span>{" "}
            Conversations Into Revenue & Pipeline
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            The sovereign conversational commerce platform for growing teams. Shared multi-agent inbox, automated routing, targeted broadcasts, built-in team collaboration, and real-time CRM webhooks —{" "}
            <span className="text-slate-900 font-semibold">
              with transparent, lower per-seat and per-message rates
            </span>
            .
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="#walkthrough"
              className="w-full sm:w-auto px-7 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>See Live UI Walkthrough</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={`https://wa.me/${companyContact.whatsappNumber}?text=Hi%20Kartik%2C%20I%20want%20to%20deploy%20WaveConnect%20for%20my%20team`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-white/90 backdrop-blur-md hover:bg-white border border-slate-200 text-slate-800 font-semibold text-xs sm:text-sm tracking-wide transition-all flex items-center justify-center gap-2 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span>Book 1-on-1 Walkthrough</span>
            </a>
          </div>

          {/* Quick Pillar Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 max-w-3xl w-full mx-auto">
            <div className="p-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 text-center space-y-0.5 shadow-2xs">
              <div className="text-orange-600 font-mono font-bold text-xs">
                1,000 FREE / Mo
              </div>
              <div className="text-[11px] text-slate-500">
                Meta Service Conversations
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 text-center space-y-0.5 shadow-2xs">
              <div className="text-slate-900 font-mono font-bold text-xs">
                50+ AGENTS
              </div>
              <div className="text-[11px] text-slate-500">
                Simultaneous Web Access
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 text-center space-y-0.5 shadow-2xs">
              <div className="text-orange-600 font-mono font-bold text-xs">
                100% PRIVATE DATA
              </div>
              <div className="text-[11px] text-slate-500">
                Dedicated Docker Stack
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 text-center space-y-0.5 shadow-2xs">
              <div className="text-slate-900 font-mono font-bold text-xs">
                &lt; 50ms LATENCY
              </div>
              <div className="text-[11px] text-slate-500">
                Instant Real-Time Webhooks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GALLABOX-STYLE STICKY QUICK JUMP PILL BAR ─── */}
      <div className="sticky top-[68px] sm:top-[72px] z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/90 py-2.5 px-4 shadow-2xs">
        <div className="max-w-7xl mx-auto flex items-center justify-start sm:justify-center gap-2 overflow-x-auto scrollbar-none text-xs font-semibold">
          <a
            href="#lifecycle"
            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 whitespace-nowrap transition-colors"
          >
            🎯 4-Stage Lifecycle
          </a>
          <a
            href="#walkthrough"
            className="px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 whitespace-nowrap transition-colors font-bold"
          >
            📸 UI Walkthrough ("Kaha Par Kya")
          </a>
          <a
            href="#industries"
            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 whitespace-nowrap transition-colors"
          >
            🏢 Industry Solutions
          </a>
          <a
            href="#teams"
            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 whitespace-nowrap transition-colors"
          >
            👥 Solutions by Team
          </a>
          <a
            href="#calculator"
            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 whitespace-nowrap transition-colors"
          >
            💰 Transparent ROI Calculator
          </a>
          <a
            href="#infrastructure"
            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 whitespace-nowrap transition-colors"
          >
            ⚙️ Docker Specs
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-24">
        {/* ─── SECTION 1: THE 4-STAGE REVENUE LIFECYCLE (GALLABOX FRAMEWORK) ─── */}
        <section id="lifecycle" className="space-y-10 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-200/80">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              The Complete WhatsApp Revenue Engine
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Capture, Qualify, Close & Retain — All in One Sovereign Platform
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Just like Gallabox organises your customer lifecycle, WaveConnect handles every touchpoint from the first ad click to the final payment — without punitive per-agent software taxes.
            </p>
          </div>

          {/* 4-Stage Step Selector Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {lifecycleStages.map((stage) => {
              const Icon = stage.icon;
              const isActive = activeLifecycleStage === stage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveLifecycleStage(stage.id as any)}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? "bg-white border-orange-500 shadow-md ring-2 ring-orange-500/20"
                      : "bg-slate-50/80 border-slate-200/80 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        isActive
                          ? "bg-orange-600 text-white"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      STAGE {stage.number}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-orange-600" : "text-slate-400"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {stage.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Deep-Dive Card */}
          {(() => {
            const currentStage =
              lifecycleStages.find((s) => s.id === activeLifecycleStage) ||
              lifecycleStages[0];
            return (
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-8">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest">
                        Stage {currentStage.number} • Comprehensive Engine
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        {currentStage.tagline}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {currentStage.description}
                    </p>

                    <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-200/80 text-xs text-orange-950 font-medium">
                      📍 <strong>WaveConnect Location:</strong> {currentStage.uiPath}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      {currentStage.capabilities.map((cap, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">
                              {cap.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-snug">
                            {cap.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <a
                        href="#walkthrough"
                        className="inline-flex items-center gap-2 text-xs font-bold text-orange-600 hover:text-orange-700"
                      >
                        <span>See where this happens in the UI below</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden bg-white">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/90 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                          <span className="text-[11px] font-mono text-slate-500 bg-white px-2.5 py-0.5 rounded border border-slate-200 ml-2">
                            app.techwale.in/waveconnect
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                          {currentStage.title}
                        </span>
                      </div>
                      <div className="p-2 sm:p-2.5 bg-slate-50/70">
                        <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-xs bg-white">
                          <img
                            src={currentStage.previewImg}
                            alt={currentStage.title}
                            className="w-full h-auto block object-contain object-top"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* ─── SECTION 2: THE REAL UI WALKTHROUGH — "KAHA PAR JAAKE KYA HOTA HAI" ─── */}
        <section id="walkthrough" className="space-y-10 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-200/80">
              <Search className="w-3.5 h-3.5 text-orange-600" />
              Real UI Screenshots & Step-by-Step Breakdown
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Kaha Par Jaake Kya Hota Hai — Complete WaveConnect Tour
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every screen below is taken directly from our live running production instance at <span className="font-mono text-orange-700 font-bold">chat.wavesandwires.in</span>. Inspect exactly where your team clicks, what buttons do, and how conversations flow.
            </p>
          </div>

          {/* Screen Tab Buttons (Horizontally Scrollable) */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {uiScreens.map((screen) => {
              const isActive = activeScreenTab === screen.id;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveScreenTab(screen.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? "bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-500/25 scale-[1.02]"
                      : "bg-slate-100 text-slate-600 border-slate-200/80 hover:text-slate-900 hover:bg-slate-200/60"
                  }`}
                >
                  {screen.navPill}
                </button>
              );
            })}
          </div>

          {/* Walkthrough Spotlight Container */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 lg:p-12 shadow-sm space-y-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: UI Action Guide & Controls */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest">
                      Screen Blueprint
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                      {currentUiScreen.badge}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {currentUiScreen.title}
                  </h3>
                </div>

                {/* Exact UI Location Callout */}
                <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-xs space-y-1">
                  <div className="font-bold text-orange-950 flex items-center gap-1.5">
                    <span>📍 Where in WaveConnect UI:</span>
                  </div>
                  <div className="font-mono text-orange-800 font-semibold">
                    {currentUiScreen.location}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {currentUiScreen.summary}
                </p>

                {/* What Happens Here List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-orange-600" />
                    <span>What happens on this screen:</span>
                  </h4>
                  <div className="space-y-2.5">
                    {currentUiScreen.whatHappens.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <span className="w-4 h-4 rounded-full bg-orange-100 text-orange-700 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Controls & Capabilities List */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-500 tracking-wider block">
                    Key UI Controls Available:
                  </span>
                  <div className="space-y-1.5">
                    {currentUiScreen.controls.map((ctrl, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-800">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{ctrl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct CTA for this screen */}
                <div className="pt-1 flex items-center gap-3">
                  <a
                    href={`https://wa.me/${companyContact.whatsappNumber}?text=Hi%20Kartik%2C%20show%20me%20a%20walkthrough%20of%20WaveConnect%20${encodeURIComponent(currentUiScreen.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-md shadow-orange-500/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Try This Screen Live</span>
                  </a>
                  <a
                    href="https://chat.wavesandwires.in"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-slate-600 hover:text-orange-600 inline-flex items-center gap-1"
                  >
                    <span>Launch chat.wavesandwires.in</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Full-Fidelity Screenshot in macOS Frame */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden bg-white">
                  {/* macOS Toolbar */}
                  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/90 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                      <div className="flex items-center gap-1.5 bg-white px-2.5 py-0.5 rounded border border-slate-200/80 ml-2 shadow-2xs">
                        <img
                          src="/brand/waveconnect-logo.png"
                          alt="WaveConnect"
                          className="w-3.5 h-3.5 object-contain"
                        />
                        <span className="text-[11px] font-mono text-slate-600 truncate max-w-[200px]">
                          chat.wavesandwires.in
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live Verified Screenshot
                    </span>
                  </div>

                  {/* Real Screenshot Preview */}
                  <div className="p-2 sm:p-2.5 bg-slate-50/70">
                    <div className="rounded-xl overflow-hidden border border-slate-200/90 shadow-xs bg-white">
                      <img
                        src={currentUiScreen.screenshot}
                        alt={currentUiScreen.title}
                        className="w-full h-auto block object-contain object-top"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: SOLUTIONS BY INDUSTRY & TEAM (GALLABOX MEGA-MENU MATRIX) ─── */}
        <section id="industries" className="space-y-10 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-200/80">
              <Building2 className="w-3.5 h-3.5 text-orange-600" />
              Tailored by Industry & Department
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pre-Configured Workflows for Your Exact Business
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every vertical operates differently. WaveConnect comes pre-configured with templates, routing rules, and custom tags designed specifically for your industry.
            </p>
          </div>

          {/* Industry Grid Selector (8 Sectors) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {industrySolutions.map((ind) => {
              const Icon = ind.icon;
              const isActive = activeIndustry === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustry(ind.id as any)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-2 ${
                    isActive
                      ? "bg-white border-orange-500 shadow-md ring-2 ring-orange-500/20 text-orange-700"
                      : "bg-slate-50/80 border-slate-200/80 hover:bg-white text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-bold leading-tight">
                    {ind.name.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Industry Deep-Dive Card */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
                    <currentIndustry.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      {currentIndustry.name}
                    </h3>
                    <p className="text-xs text-orange-600 font-semibold">
                      {currentIndustry.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {currentIndustry.points.map((pt, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-700"
                    >
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 text-center space-y-4">
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-orange-600 font-mono">
                    {currentIndustry.stat}
                  </div>
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {currentIndustry.statLabel}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Proven benchmark observed across active deployment client workspaces.
                </p>
                <a
                  href={`https://wa.me/${companyContact.whatsappNumber}?text=Hi%20Kartik%2C%20show%20me%20WaveConnect%20setup%20for%20${encodeURIComponent(currentIndustry.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Get {currentIndustry.name.split(" ")[0]} Blueprint</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SOLUTIONS BY TEAM ─── */}
        <section id="teams" className="space-y-8 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-200/80">
              <Users className="w-3.5 h-3.5 text-orange-600" />
              Role-Specific Superpowers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Designed For Every Team in Your Organisation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {teamSolutions.map((team) => (
              <div
                key={team.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-orange-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
                      <team.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold">
                      {team.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {team.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {team.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  {team.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-700">
                      <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── SECTION 4: TRANSPARENT META CLOUD API ROI CALCULATOR ─── */}
        <section id="calculator" className="space-y-8 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-emerald-200">
              <Coins className="w-3.5 h-3.5 text-emerald-600" />
              Transparent ROI & Savings Engine
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Save On Every Agent & Every Message
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              WaveConnect is built for growing teams — lower per-agent costs and lower per-message rates than standard platforms. Move the sliders to see what you save.
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded-3xl bg-slate-50/70 border border-slate-200/90 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Sliders */}
              <div className="lg:col-span-7 space-y-8">
                {/* Agent Count Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase font-bold text-slate-700 tracking-wider">
                      Number of Team Agents:
                    </label>
                    <span className="text-2xl font-black text-emerald-600 font-mono">
                      {agentCount} <span className="text-xs text-slate-500 font-normal">Agents</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="50"
                    step="1"
                    value={agentCount}
                    onChange={(e) => setAgentCount(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>3 Agents (Starter)</span>
                    <span>15 Agents (Mid Size)</span>
                    <span>50 Agents (Enterprise)</span>
                  </div>
                </div>

                {/* Monthly Conversations Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase font-bold text-slate-700 tracking-wider">
                      Monthly WhatsApp Conversations:
                    </label>
                    <span className="text-2xl font-black text-slate-900 font-mono">
                      {monthlyConvos.toLocaleString()}{" "}
                      <span className="text-xs text-slate-500 font-normal">Convos</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="1000"
                    value={monthlyConvos}
                    onChange={(e) => setMonthlyConvos(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>1,000 / mo</span>
                    <span>10,000 / mo</span>
                    <span>50,000 / mo</span>
                  </div>
                </div>

                {/* Free Tier Pass-through Guarantee */}
                <div className="p-4 rounded-2xl bg-white border border-emerald-200/90 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Meta Official Free Tier Passed Directly To You</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed pl-6">
                    Meta provides every WhatsApp Cloud API account with <strong>1,000 FREE service conversations every month</strong>. Legacy middleware SaaS vendors often capture or cap this — WaveConnect passes 100% of it directly to your business.
                  </p>
                </div>
              </div>

              {/* Price Cards Comparison */}
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Annual Cost Breakdown
                </div>

                {/* Legacy Platforms */}
                <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-950 uppercase tracking-wider">
                      Other WhatsApp Platforms
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-rose-700">
                      Standard seat fees apply
                    </span>
                  </div>
                  <div className="text-2xl font-black text-rose-600 font-mono">
                    ₹{totalStandardAnnualCost.toLocaleString()}{" "}
                    <span className="text-xs text-rose-500 font-normal">/ year</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Typical market base plan + per-agent add-on charges + middleware conversation margins.
                  </p>
                </div>

                {/* WaveConnect Sovereign */}
                <div className="p-5 rounded-2xl bg-emerald-50/50 border-2 border-emerald-500 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                      WaveConnect (Sovereign Platform)
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      Lean Rates
                    </span>
                  </div>
                  <div className="text-2xl font-black text-emerald-700 font-mono">
                    ₹{totalWaveConnectAnnualCost.toLocaleString()}{" "}
                    <span className="text-xs text-emerald-600 font-normal">/ year</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Lean platform + lower per-agent rate for {agentCount} agents + wholesale Meta pass-through.
                  </p>
                </div>

                {/* Net Savings Box */}
                <div className="p-5 rounded-2xl bg-slate-900 text-white text-center space-y-1 shadow-lg">
                  <div className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Net Annual Client Savings
                  </div>
                  <div className="text-3xl font-black font-mono">
                    Save ₹{annualSavings.toLocaleString()}{" "}
                    <span className="text-sm font-semibold text-emerald-400">
                      (-{savingsPercent}%)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    That is money reinvested into your actual marketing and team growth instead of software seats.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 5: ENTERPRISE DOCKER INFRASTRUCTURE ─── */}
        <section id="infrastructure" className="space-y-8 scroll-mt-32">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-slate-200">
              <Database className="w-3.5 h-3.5 text-orange-600" />
              Engineering Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Enterprise Docker Infrastructure
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              High-concurrency microservice architecture deployed on dedicated cloud nodes with sub-50ms message throughput.
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-8">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
                <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider block">
                  1. Webhook Ingress
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  Meta WhatsApp Cloud API
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct webhook push from Meta with HMAC-SHA256 signature verification over HTTPS.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
                <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider block">
                  2. Reverse Proxy & SSL
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  Apache2 / Caddy Proxy
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Auto-renewing Let's Encrypt TLS certificates routing traffic to internal Docker ports.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
                <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider block">
                  3. High-Speed Processing
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  Sidekiq & Redis Queue
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Background job workers handling parallel message fan-outs, broadcast batches, and webhooks.
                </p>
              </div>
            </div>

            {/* Production Matrix Table */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase font-bold text-slate-500 tracking-wider block">
                Production Services Matrix (VPS: 72.61.224.225)
              </span>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono">
                      <th className="py-2.5 px-3 font-semibold">Service Name</th>
                      <th className="py-2.5 px-3 font-semibold">Container / Daemon</th>
                      <th className="py-2.5 px-3 font-semibold">Internal Port</th>
                      <th className="py-2.5 px-3 font-semibold">Role</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-slate-900 font-sans">WaveConnect Core Rails</td>
                      <td className="py-2.5 px-3 text-slate-600">waveconnect-core-1</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">:8000</td>
                      <td className="py-2.5 px-3 text-slate-700 font-sans">Core CRM & Meta Webhook Controller</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">● Active</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-slate-900 font-sans">Internal Team Groups</td>
                      <td className="py-2.5 px-3 text-slate-600">PM2: waveconnect-team-groups</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">:8002</td>
                      <td className="py-2.5 px-3 text-slate-700 font-sans">Node.js Multi-Tenant Group Chat & File Storage</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">● Active</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-slate-900 font-sans">Background Workers</td>
                      <td className="py-2.5 px-3 text-slate-600">waveconnect-sidekiq-1</td>
                      <td className="py-2.5 px-3 text-slate-500">Internal</td>
                      <td className="py-2.5 px-3 text-slate-700 font-sans">Bulk Broadcast Engine & Outbound Webhooks</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">● Active</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-slate-900 font-sans">Vector Relational DB</td>
                      <td className="py-2.5 px-3 text-slate-600">waveconnect-postgres-1</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">:5432</td>
                      <td className="py-2.5 px-3 text-slate-700 font-sans">PostgreSQL 16 (pgvector) Persistent Storage</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">● Active</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-slate-900 font-sans">In-Memory Cache</td>
                      <td className="py-2.5 px-3 text-slate-600">waveconnect-redis-1</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-bold">:6379</td>
                      <td className="py-2.5 px-3 text-slate-700 font-sans">PubSub WebSockets & Live Presence Tracking</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">● Active</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 6: FAQ ─── */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Clear answers on Meta compliance, per-agent licenses, and migration.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {[
              {
                q: "Is WaveConnect officially compliant with Meta's WhatsApp Business terms?",
                a: "Yes, 100%. WaveConnect integrates directly with the official Meta WhatsApp Cloud API. Messages flow via Meta's encrypted servers with verified sender credentials. There is zero risk of phone number bans."
              },
              {
                q: "How does WaveConnect differ from Gallabox, Wati, or Interakt?",
                a: "Gallabox, Wati, and Interakt charge high recurring per-agent seat fees (₹1,500 to ₹3,000 per user every month) and often mark up official conversation rates. WaveConnect is sovereign software: you pay a flat license, onboard 10 to 50+ staff with zero per-seat penalty, and enjoy wholesale direct Meta conversation rates."
              },
              {
                q: "Do I get the 1,000 free Meta conversations every month?",
                a: "Yes! Meta provides every WhatsApp Cloud API account with 1,000 free service conversations per month. WaveConnect passes 100% of this free quota directly to your business with zero deduction."
              },
              {
                q: "How does the built-in Team Groups feature replace Slack?",
                a: "WaveConnect features a built-in multi-tenant Team Groups service right in the sidebar. Your agents can create departmental rooms (#Sales Closers, #Escalations, #General), share files up to 10MB, and @mention colleagues without ever leaving the customer chat window."
              },
              {
                q: "Can we push WhatsApp leads into our existing CRM (HubSpot, Zoho, or custom DB)?",
                a: "Yes. WaveConnect features a sub-50ms real-time Webhook Engine. Whenever a new customer reaches out or sends a message, events like contact_created and message_created are automatically pushed to your endpoint with full JSON payloads."
              }
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs open:border-orange-300 transition-all"
              >
                <summary className="font-bold text-sm text-slate-900 cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.q}</span>
                  <span className="text-orange-600 font-mono text-base group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ─── SECTION 7: HIGH-CONVERSION DEPLOYMENT CTA ─── */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white border border-orange-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-mono font-bold uppercase tracking-wider border border-orange-500/30 inline-block">
              Ready in Under 24 Hours
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Deploy WaveConnect for Your Team Today
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Connect your official Meta WhatsApp number, invite your entire sales & support staff, and experience sovereign customer engagement.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}?text=Hi%20Kartik%2C%20I%20want%20to%20deploy%20WaveConnect%20for%20my%20business`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-orange-500/30 transition-all cursor-pointer"
            >
              Deploy Dedicated Instance
            </a>

            <a
              href="https://chat.wavesandwires.in"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2"
            >
              <span>Launch Live Console</span>
              <ExternalLink className="w-4 h-4 text-orange-400" />
            </a>
          </div>

          <p className="text-[11px] text-slate-500 font-mono">
            Zero per-agent licensing fees • Dedicated cloud container • Direct WhatsApp engineering support
          </p>
        </section>
      </div>
    </div>
  );
};
