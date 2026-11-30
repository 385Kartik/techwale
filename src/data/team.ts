export interface TeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  image: string;
  bio: string;
  detailedBio: string[];
  skills: string[];
  social: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    email?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: "kartik-parmar",
    name: "Kartik Parmar",
    role: "Co-Founder & Lead Developer",
    badge: "Engineering & Architecture",
    image: "/kartik.webp",
    bio: "The technical force behind TechWale. Specializes in scalable system architecture, high-concurrency database engineering, AI automation, and full-stack platforms.",
    detailedBio: [
      "Kartik is the lead architect who establishes technical benchmarks across all client platforms. From atomic PostgreSQL logic preventing overselling on high-volume stores to virtualized dashboards that stay fast with large data, he bridges elegant UI with rock-solid backend engineering.",
      "With deep expertise in React, TypeScript, Node.js, Supabase, and AWS infrastructure, Kartik translates ambitious product concepts into resilient, production-grade applications that scale smoothly.",
      "His engineering philosophy focuses on clean schema design, zero unnecessary dependencies, and building systems that require zero maintenance headaches."
    ],
    skills: ["Enterprise Architecture", "React & TypeScript", "PostgreSQL & Supabase", "AWS Cloud / DevOps", "AI LLM Integrations", "Database Concurrency"],
    social: {
      linkedin: "https://www.linkedin.com/in/parmarkartik385/",
      github: "https://github.com/385Kartik",
      instagram: "https://www.instagram.com/p_kartik_385/",
      email: "officialdevora1@gmail.com"
    }
  },
  {
    id: "mahek-shah",
    name: "Mahek Shah",
    role: "Co-Founder & Project Manager",
    badge: "Operations & Delivery",
    image: "/Mahek.webp",
    bio: "Bridges client visions with technical execution. Spearheads agile sprint planning, quality assurance, and on-time project milestones.",
    detailedBio: [
      "Mahek ensures every build runs like clockwork. Acting as the critical liaison between non-technical stakeholders and developers, she translates complex business requirements into clear sprint backlogs.",
      "Her rigorous management framework covers sprint planning, rigorous multi-device QA testing, stakeholder status demos, and smooth production handoffs.",
      "Under her direction, TechWale maintains an on-time project delivery track record across startups, D2C brands, and corporate clients."
    ],
    skills: ["Agile Sprint Management", "Client Requirement Scoping", "Cross-Device QA Testing", "Milestone Tracking", "Resource Coordination"],
    social: {
      linkedin: "https://www.linkedin.com/in/mahek-shah0389/",
      github: "https://github.com/395Mahek",
      email: "officialdevora1@gmail.com"
    }
  },
  {
    id: "jayesh-vijayan",
    name: "Jayesh Vijayan",
    role: "Co-Founder & Head of Business Strategy",
    badge: "Commercial Strategy & Expansion",
    image: "/jayesh.svg",
    bio: "Spearheads TechWale's commercial roadmap, enterprise expansion, and strategic partnerships. Focuses on architecting high-yield automated infrastructure for growth businesses.",
    detailedBio: [
      "Jayesh drives commercial growth, client account governance, and strategic enterprise roadmaps at TechWale. He collaborates directly with retail operators, fast-scaling startups, and enterprises to unlock new revenue streams through custom software.",
      "His commercial approach emphasizes predictable deliverables, transparent milestone schedules, and sustainable digital ROI over short-term agency markups.",
      "Under his strategic leadership, TechWale has expanded its footprint across transactional platforms, enterprise WhatsApp CRM, and dedicated SaaS development."
    ],
    skills: ["Enterprise Strategy", "Strategic Partnerships", "Operational Governance", "Commercial Structuring", "High-ROI Roadmaps"],
    social: {
      email: "officialdevora1@gmail.com"
    }
  },
  {
    id: "mamta-jayesh",
    name: "Mamta Jayesh",
    role: "Co-Founder & Head of Client Relations",
    badge: "Client Experience & Operations",
    image: "/mamta.svg",
    bio: "Directs client relationship management, operational excellence, and delivery standards. Ensures every stakeholder engagement receives founder-level transparency and dedicated support.",
    detailedBio: [
      "Mamta oversees client relationships and operational alignment across all active projects. She ensures every client onboarding is smooth, transparent, and strictly aligned with business objectives.",
      "Her commitment to white-glove client success guarantees rapid turnaround times, transparent feedback loops, and seamless coordination between technical leads and business stakeholders.",
      "She champions client trust and long-term retention, upholding TechWale's reputation for dependable, founder-led execution."
    ],
    skills: ["Client Relationship Management", "Operational Excellence", "Stakeholder Communication", "Quality Assurance", "Partner Success"],
    social: {
      email: "officialdevora1@gmail.com"
    }
  }
];
