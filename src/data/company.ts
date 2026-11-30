export interface Metric {
  value: string;
  label: string;
  description: string;
}

export const companyMetrics: Metric[] = [
  { value: "7", label: "Ready platforms", description: "Team inbox, sales monitoring, vendor bot, CRM, online store, AI bot and Chrome extension." },
  { value: "48h", label: "Setup time", description: "Bundles go live in 24–48 hours with a dedicated onboarding engineer." },
  { value: "₹0", label: "Per-user fees", description: "Add your whole team at one flat monthly price." },
  { value: "2", label: "Months free", description: "Pay yearly and get two months at no extra cost." }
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
