export interface LegalDocument {
  slug: string;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: {
    title: string;
    body: string;
  }[];
}

export const legalDocuments: Record<string, LegalDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    lastUpdated: "July 2026",
    summary: "At TechWale, we believe that we connect on trust, not on money. We treat your proprietary company data and user records with uncompromising respect and confidentiality.",
    sections: [
      {
        title: "1. Core Privacy Commitment",
        body: "TechWale will NEVER sell, monetize, or repurpose your business data for our own initiatives. Your data belongs exclusively to your business. We act solely as software engineers and technical custodians."
      },
      {
        title: "2. Information We Collect",
        body: "Client Records: When booking discovery calls or entering development contracts, we collect primary point-of-contact details including full name, business email, phone number, and project specifications.\n\nEnd-User Data Processing: Under our Managed Subscription offerings (CRM, WhatsApp Automations, Admin Suites), our cloud infrastructure processes customer records strictly on your behalf as a Data Processor."
      },
      {
        title: "3. Operational Use of Information",
        body: "We process collected information solely to build, deploy, maintain, and support software platforms; provide 24/7 infrastructure monitoring; and transmit critical operational alerts or billing statements."
      },
      {
        title: "4. Infrastructure & Third-Party Processors",
        body: "We utilize industry-standard, ISO/SOC-2 certified cloud providers including Amazon Web Services (AWS), Supabase, Vercel, and Razorpay. All cloud interactions adhere to TLS/HTTPS encrypted transport."
      },
      {
        title: "5. Data Retention & Portability",
        body: "Should you ever conclude your relationship with TechWale, we provide an immediate, structured data export (JSON/CSV/SQL dump). We never hold client data hostage."
      }
    ]
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    lastUpdated: "July 2026",
    summary: "Welcome to TechWale. By commissioning projects or subscribing to our software management tiers, you agree to these transparent terms.",
    sections: [
      {
        title: "1. Service Operational Models",
        body: "TechWale operates under two distinct models:\n\na) Managed Subscriptions (Launch, Automate, Scale, Custom Enterprise): We build, host, monitor, and continuously enhance your platform for an all-inclusive recurring monthly fee.\n\nb) One-Time Custom Development: We architect and deliver software based on a fixed scope. Upon full milestone settlement, complete source code ownership transfers to your company."
      },
      {
        title: "2. Code Ownership & Intellectual Property",
        body: "Under One-Time Custom builds, you own 100% of the bespoke source code, databases, and assets delivered upon final milestone clearance. Under Managed Subscriptions, TechWale retains ownership of the underlying multi-tenant framework while you hold 100% ownership over all business data, customer records, and proprietary brand content."
      },
      {
        title: "3. Milestone Payment Schedules",
        body: "For fixed custom projects below ₹15,000, 100% payment is due upon successful staging deployment. For projects above ₹15,000, payments follow a 10% kickoff advance, 20% midpoint sprint demo, and 70% upon final production sign-off."
      },
      {
        title: "4. Official TRAI-DLT SMS Compliance",
        body: "For WhatsApp and SMS notifications within India, business entities must adhere to TRAI-DLT regulatory registration. TechWale provides onboarding guidance and passes 100% of telecom regulatory fees at pure cost with 0% agency markup."
      }
    ]
  },
  "refund-policy": {
    slug: "refund-policy",
    title: "Refund Policy",
    lastUpdated: "July 2026",
    summary: "Clear, equitable terms governing service cancellation, milestone disputes, and subscription terms.",
    sections: [
      {
        title: "1. Milestone-Based Projects",
        body: "Because custom engineering involves dedicated engineering sprints and server allocations, milestone payments released following verified demo approval are non-refundable. If you cancel prior to midpoint delivery, unspent milestone allocations are returned."
      },
      {
        title: "2. Managed Monthly Subscriptions",
        body: "Subscriptions can be canceled at any time with 15 days written notice before the next monthly billing cycle. No further recurring charges will be incurred following cancellation."
      },
      {
        title: "3. Quality Assurance Guarantee",
        body: "All fixed custom builds come with two complimentary revision cycles and a 14-day post-launch bug warranty ensuring all scope items operate cleanly."
      }
    ]
  },
  "service-level-agreement": {
    slug: "service-level-agreement",
    title: "Service Level Agreement (SLA)",
    lastUpdated: "July 2026",
    summary: "Our commitment to high uptime, rapid bug turnaround, and proactive infrastructure monitoring.",
    sections: [
      {
        title: "1. Infrastructure Availability",
        body: "We target a 99.9% uptime metric across all managed applications hosted on our AWS and Supabase clusters."
      },
      {
        title: "2. Incident Response Times",
        body: "Critical severity outages (platform completely inaccessible) receive emergency attention within 2 hours. General feature inquiries or content edits are addressed within 1 business day."
      },
      {
        title: "3. Backup Protocol",
        body: "Managed client databases undergo automated daily snapshots with cross-region replication to prevent catastrophic data loss."
      }
    ]
  },
  "trust-and-safety": {
    slug: "trust-and-safety",
    title: "Trust, Security & Safety",
    lastUpdated: "July 2026",
    summary: "How TechWale safeguards database records, customer identities, and payment pipelines.",
    sections: [
      {
        title: "1. Row-Level Security (RLS)",
        body: "Every database table built with Supabase/PostgreSQL is protected with strict Row-Level Security policies ensuring no unauthorized tenant can access sibling records."
      },
      {
        title: "2. Payment Tokenization",
        body: "We never store raw credit card numbers or UPI PINs on client databases. All financial transactions are tokenized via certified PCI-DSS Level 1 processors (Razorpay and Stripe)."
      },
      {
        title: "3. Security Headers & CSP",
        body: "Production deployments feature Content Security Policy (CSP), HTTP Strict Transport Security (HSTS), and encrypted session management to shield against XSS and CSRF exploits."
      }
    ]
  }
};
