export interface Metric {
  value: string;
  label: string;
  description: string;
}

export const companyMetrics: Metric[] = [
  { value: "7", label: "Ready platforms", description: "Team inbox, sales monitoring, vendor bot, CRM, online store, AI bot and Chrome extension." },
  { value: "48h", label: "Setup time", description: "Most platforms go live in 24–48 hours with an engineer guiding you." },
  { value: "₹0", label: "Setup fee", description: "No setup fee on ChatBox, ChatSy, VendorFlow and Vani AI." },
  { value: "33%", label: "Less on yearly", description: "Yearly billing costs up to 33% less than monthly." }
];

export const corePhilosophy = [
  {
    title: "Battle-Tested Production Code",
    description: "Every tool we offer is already operating at scale in live commercial businesses—not experimental prototypes or unverified open-source forks.",
    metric: "Proven Reliability"
  },
  {
    title: "Predictable, Lean Pricing",
    description: "Plans go by team size or usage, with yearly billing for the lowest price and no setup fee on most platforms.",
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
    chatbox: "https://chat.wavesandwires.in",
    superAdmin: "https://chat.wavesandwires.in/super_admin",
    docs: "https://chat.wavesandwires.in/team-chat/docs.html",
    numberwaleWeb: "https://numberwale.com"
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/techwale",
    instagram: "https://www.instagram.com/techwale.in/",
    facebook: "https://www.facebook.com/profile.php?id=61597139175721",
    /** Google Business Profile (Maps listing), by its stable CID. */
    google: "https://www.google.com/maps?cid=16973104830523664459",
    whatsapp: "https://wa.me/917417484184"
  }
};
