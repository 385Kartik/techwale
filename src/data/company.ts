export interface Testimonial {
  name: string;
  role: string;
  company: string;
  project: string;
  text: string;
  avatarLetter: string;
}

export interface Metric {
  value: string;
  label: string;
  description: string;
}

export const companyMetrics: Metric[] = [
  { value: "6+", label: "Proprietary Platforms", description: "Production-tested SaaS, WhatsApp monitoring engines & ERP systems." },
  { value: "2.4M+", label: "Records Processed", description: "High-throughput inventory, number catalogs & financial transactions." },
  { value: "100%", label: "Multi-Tenant Ready", description: "Zero per-seat license taxes. Onboard entire teams at flat monthly rates." },
  { value: "99.9%", label: "Engine Uptime", description: "Resilient Baileys sessions, Docker orchestration & automated reconnections." },
  { value: "24/7", label: "Automated Workflows", description: "Autonomous WhatsApp bots handling vendor stock updates and customer sales." }
];

export const clientLogos = [
  "NUMBERWALE",
  "WAVES & WIRES",
  "WHEATFLOW",
  "KNISH",
  "VIBETIX",
  "NAVRANG TELECOM",
  "SHREE GOPAL AGENCY",
  "EZTRIP",
  "PRINT-IT"
];

export const testimonials: Testimonial[] = [
  {
    name: "Numberwale Operations",
    role: "Founding Partner",
    company: "Numberwale.com",
    project: "Full B2B VIP Number Commerce & Bot Ecosystem",
    text: "Numberwale Tech's automated WhatsApp vendor bot and custom ERP transformed our business. Vendors upload thousands of numbers directly in WhatsApp groups, and our inventory updates in real time with zero human lag.",
    avatarLetter: "N"
  },
  {
    name: "Yogesh Kalathiya",
    role: "Director",
    company: "Wheatflow B2B",
    project: "High-Throughput Distribution System",
    text: "Working with the Numberwale Tech engineering team has been seamless. They built our high-concurrency inventory platform handling over 2.4 million rows with zero UI freezing and instant search.",
    avatarLetter: "Y"
  },
  {
    name: "Amit Patel",
    role: "Managing Director",
    company: "Waves & Wires Telecom",
    project: "WaveConnect Multi-Agent Team Inbox",
    text: "WaveConnect replaced our fragmented team chat tools. Our entire sales team now operates from one unified inbox with internal collision notes and automated lead webhooks.",
    avatarLetter: "A"
  }
];

export const corePhilosophy = [
  {
    title: "Battle-Tested Production Code",
    description: "Every tool we offer is already operating at scale in live commercial businesses—not experimental prototypes or unverified open-source forks.",
    metric: "Proven Reliability"
  },
  {
    title: "Predictable, Lean Pricing",
    description: "Expanding your team shouldn't trigger punitive billing penalties. Our platforms are priced with lean per-agent and per-message rates built for scale.",
    metric: "Transparent ROI"
  },
  {
    title: "Instant 1-Click Deployment",
    description: "Multi-tenant architecture and containerized backends mean your customized business software goes live within hours, not months.",
    metric: "Same-Day Setup"
  },
  {
    title: "Direct Founder Engineering Support",
    description: "You work directly with principal software engineers who build, monitor, and optimize your systems. Zero junior tier-1 call center delays.",
    metric: "Dedicated Engineers"
  }
];

export const companyContact = {
  name: "TechWale",
  tagline: "Building Business with Technology",
  email: "tech@numberwale.com",
  phonePrimary: "+91 74174 84184",
  whatsappNumber: "917417484184",
  location: "Mumbai, Maharashtra, India",
  hours: "Mon – Sat: 10:00 AM – 8:00 PM IST (24/7 Automated Monitoring)",
  demoUrls: {
    waveconnect: "https://chat.wavesandwires.in",
    superAdmin: "https://chat.wavesandwires.in/super_admin",
    docs: "https://chat.wavesandwires.in/team-chat/docs.html",
    numberwaleWeb: "https://numberwale.com"
  },
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    whatsapp: "https://wa.me/917417484184"
  }
};
