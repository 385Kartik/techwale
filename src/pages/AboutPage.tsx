import React from "react";
import { Link } from "react-router-dom";
import { teamMembers } from "@/data/team";
import { companyContact } from "@/data/company";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import {
  ArrowRight,
  Shield,
  Target,
  Award,
  CheckCircle2,
  Mail
} from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "@/components/Icons";

export const AboutPage: React.FC = () => {
  const deliverySteps = [
    { num: "01", title: "Discovery & Scope Scoping", desc: "We deep-dive into your business workflows, audience pain points, and technical objectives to define an unambiguous technical specification." },
    { num: "02", title: "Architecture & Data Schema", desc: "Kartik models the PostgreSQL database schema, API contracts, security policies, and third-party webhooks before writing UI code." },
    { num: "03", title: "UI/UX Prototyping", desc: "Mahek coordinates high-fidelity wireframes and user flow prototypes, aligning design with conversion psychology and speed." },
    { num: "04", title: "Agile Sprints & Staging Demos", desc: "Bi-weekly sprint progress deployed to private staging URLs. You test real working software with real test data as it is being built." },
    { num: "05", title: "Cross-Device QA & Security", desc: "Rigorous responsive testing across iOS, Android, macOS, and Windows. Automated stress tests for concurrent transactions." },
    { num: "06", title: "Production Cloud Deployment", desc: "Zero-downtime cutover on AWS or Supabase with SSL certificates, DNS routing, and automated daily backup verification." },
    { num: "07", title: "Warranty & Compounding Scale", desc: "14-day comprehensive bug warranty plus ongoing managed subscription support so your platform evolves with your business." }
  ];

  const industries = [
    "Campus & EdTech",
    "B2B Logistics & Mandi Distribution",
    "Festive & Fashion D2C Brands",
    "Electrical & Appliance Manufacturing",
    "Wholesale & Retail Stationery",
    "Event Venues & Dynamic Ticketing",
    "AI Knowledge Platforms & Research",
    "Telecommunications & Lead Automation"
  ];

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Engineering & Innovation Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            About{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              TechWale
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Founded in Mumbai by the core engineering minds behind Numberwale.com. We design and deploy sovereign business software, autonomous WhatsApp bots, and enterprise distribution systems that operate reliably at scale.
          </p>
        </div>

        {/* ─── Architectural Curved Bottom Border Divider ─── */}
        <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 sm:h-10 lg:h-14 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,25 C480,90 960,90 1440,25"
              stroke="#fb923c"
              strokeWidth="2"
              fill="none"
              className="opacity-75"
            />
            <path
              d="M0,25 C480,90 960,90 1440,25 L1440,90 L0,90 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ─── 2. ABOUT PAGE BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-20 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}
        <div className="absolute top-1/4 -right-32 w-[650px] h-[650px] bg-gradient-to-bl from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -left-32 w-[650px] h-[650px] bg-gradient-to-tr from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

        {/* Mission & Philosophy */}
        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-white border border-slate-200 shadow-xs p-8 sm:p-10 rounded-xl space-y-4 hover:border-orange-300 hover:shadow-lg transition-all">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
              Our Purpose
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Mission</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To empower founders, business owners, and scaling enterprises with production-grade digital software that eliminates operational chaos, prevents inventory errors, and automates customer conversations around the clock.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>We connect on trust, not on money.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero lock-in: You always own your data and custom code.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Founder-led execution on every single engagement.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 shadow-xs p-8 sm:p-10 rounded-xl space-y-4 hover:border-orange-300 hover:shadow-lg transition-all">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
              Engineering Standard
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Philosophy</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Most software fails because developers prioritize flashy aesthetics over data integrity, schema consistency, and real-time concurrency. At Numberwale Tech, we build systems that handle 2.4 million rows smoothly and process simultaneous purchases without overselling.
            </p>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 font-mono">
              "Software shouldn't be a source of stress for founders. It should be a compounding competitive advantage that quietly runs your operations 24/7."
            </div>
          </div>
        </div>

        {/* Leadership Team Profiles */}
        <div className="space-y-12 relative z-10">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold block mb-1">
              Founders
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">The Minds Behind TechWale</h2>
          </div>

          <div className="space-y-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-slate-200 shadow-xs hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 p-8 sm:p-10 rounded-xl grid md:grid-cols-12 gap-8 items-start transition-all"
              >
                {/* Photo & Socials */}
                <div className="md:col-span-4 space-y-4">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/brand/logo.png';
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-2.5 pt-2">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors border border-slate-200"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <LinkedinIcon className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors border border-slate-200"
                        aria-label={`${member.name} GitHub`}
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.instagram && (
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors border border-slate-200"
                        aria-label={`${member.name} Instagram`}
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={`mailto:${member.social.email || companyContact.email}`}
                      className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors border border-slate-200"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Bio & Details */}
                <div className="md:col-span-8 space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{member.name}</h3>
                    <div className="text-xs font-mono text-orange-600 font-semibold mt-0.5">
                      {member.role}
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {member.detailedBio.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mb-2 font-semibold">
                      Core Specializations
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-50 border border-slate-200 text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Step Delivery Process */}
        <div className="space-y-10">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold block mb-1">
              Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our 7-Step Delivery Process</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {deliverySteps.map((step, idx) => (
              <div
                key={idx}
                className={`bg-white border border-slate-200 shadow-xs hover:border-slate-300 p-6 rounded-xl space-y-3 transition-all ${
                  idx === 6 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="text-2xl font-bold font-mono text-orange-600">
                  {step.num}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Industries Served */}
        <div className="bg-white border border-slate-200 shadow-xs p-8 sm:p-12 rounded-xl space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Industries Served</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Production experience across key business verticals:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {industries.map((ind, i) => (
              <span
                key={i}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono bg-slate-50 border border-slate-200 text-slate-800"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white border border-slate-200 shadow-xs p-10 sm:p-14 rounded-xl text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Ready to Partner with TechWale?
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Contact our team directly. Based in Mumbai, collaborating worldwide.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
