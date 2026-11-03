export interface TechCategory {
  id: string;
  name: string;
  description: string;
  tools: {
    name: string;
    description: string;
    badge: string;
  }[];
}

export const integrationsData: TechCategory[] = [
  {
    id: "frontend",
    name: "Frontend & Interface Engineering",
    description: "Component-driven, accessible, and ultra-responsive user interfaces.",
    tools: [
      { name: "React 18 / 19", description: "Declarative, high-performance UI library powering dynamic single-page and web apps.", badge: "Core UI" },
      { name: "TypeScript", description: "End-to-end type safety eliminating runtime bugs and documenting schemas.", badge: "Type Safety" },
      { name: "Tailwind CSS v4", description: "Utility-first design framework enabling bespoke, zero-bloat modern styling.", badge: "Styling" },
      { name: "Next.js", description: "Production-grade React framework with hybrid SSR and edge caching.", badge: "Framework" },
      { name: "TanStack / React Query", description: "Intelligent asynchronous server state caching, pagination, and optimistic updates.", badge: "State" },
      { name: "Framer Motion", description: "Hardware-accelerated fluid UI physics and transition choreography.", badge: "Animation" }
    ]
  },
  {
    id: "backend-db",
    name: "Backend, Databases & APIs",
    description: "Scalable, transactional, and high-concurrency data persistence.",
    tools: [
      { name: "PostgreSQL", description: "Enterprise relational database with ACID compliance, JSONB, and row-level security.", badge: "Relational DB" },
      { name: "Supabase", description: "Scalable Postgres backend with instant Auth, real-time channels, and edge functions.", badge: "Cloud DB" },
      { name: "Node.js & Express", description: "Event-driven asynchronous JavaScript runtime for high-throughput microservices.", badge: "Runtime" },
      { name: "MongoDB", description: "Flexible document datastore for high-volume unstructured product catalogs.", badge: "NoSQL" },
      { name: "Python / FastAPI", description: "High-performance asynchronous Python backend for ML and AI agent endpoints.", badge: "AI Backend" },
      { name: "Redis", description: "In-memory caching and session store for instant sub-millisecond retrieval.", badge: "Cache" }
    ]
  },
  {
    id: "ai-automation",
    name: "AI & Workflow Intelligence",
    description: "Conversational agents, embeddings, and intelligent document processing.",
    tools: [
      { name: "OpenAI GPT-4o", description: "State-of-the-art multi-modal LLM powering contextual reasoning and agents.", badge: "LLM" },
      { name: "Google Gemini", description: "High-speed multimodal intelligence for text, images, and documents.", badge: "LLM" },
      { name: "Groq LLaMA-3", description: "Ultra-fast inference engine streaming AI tokens at lightning speed.", badge: "Fast Inference" },
      { name: "Meta WhatsApp API", description: "Official business API for 24/7 automated customer notifications and triage.", badge: "Messaging" },
      { name: "Vector Embeddings / RAG", description: "Semantic vector search enabling hallucination-free enterprise knowledge answers.", badge: "Vector Search" }
    ]
  },
  {
    id: "payments-cloud",
    name: "Payments & Cloud Infrastructure",
    description: "Battle-tested cloud infrastructure and frictionless financial checkout.",
    tools: [
      { name: "Razorpay", description: "Seamless payments supporting UPI, Credit/Debit cards, Net Banking, and AutoPay.", badge: "India Gateway" },
      { name: "Stripe", description: "Global recurring subscription billing and multi-currency payouts.", badge: "Global Billing" },
      { name: "Amazon Web Services (AWS)", description: "Production cloud hosting: EC2 High Availability, S3 storage, RDS, and Route 53.", badge: "Cloud Infrastructure" },
      { name: "Vercel & Cloudflare", description: "Global edge CDN, automated deployments, and DDoS protection.", badge: "Edge Network" },
      { name: "Nodemailer & SMTP", description: "Transactional email delivery for receipts, OTP codes, and operational alerts.", badge: "Email API" }
    ]
  }
];
