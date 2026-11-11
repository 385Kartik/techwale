import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do I own 100% of the source code upon delivery?",
    answer: "Yes. For all our one-time custom development projects, once the final milestone payment is completed, complete source code, repository access, and database architecture transfer to you. You are 100% free to host, modify, or scale the software independently. For our Managed Subscriptions (Launch, Automate, Scale), you retain 100% ownership of your business data, customer records, and assets, while we manage the underlying cloud infrastructure.",
    category: "Ownership"
  },
  {
    question: "How do Managed Subscriptions differ from One-Time Custom Development?",
    answer: "Under Managed Subscriptions (from ₹2,499/mo), you pay zero massive upfront software development fees. We build your platform, host it on our high-speed cloud clusters, handle all security, updates, and WhatsApp integrations, and provide continuous developer maintenance. Under One-Time Custom builds (from ₹7,999 to ₹16,999+), we build to a fixed agreed scope and hand off the complete codebase upon completion.",
    category: "Business Model"
  },
  {
    question: "Are cloud servers, databases, and domain costs included?",
    answer: "Under our Managed Subscriptions, all server hosting, SSL certificates, automated database backups, and maintenance are 100% included in your flat monthly fee. For one-time custom projects, we assist you in setting up your own AWS, Supabase, or Vercel account at pure provider cost without any agency markup.",
    category: "Infrastructure"
  },
  {
    question: "What is required for WhatsApp Automation and official SMS?",
    answer: "We connect directly with the official Meta WhatsApp Cloud API to provide high-reliability 24/7 automated replies. For transactional SMS notifications within India, telecom regulations mandate TRAI-DLT registration. TechWale provides end-to-end guidance to complete your DLT registration, and we pass 100% of telecom regulatory fees at pure cost with 0% markup.",
    category: "Integrations"
  },
  {
    question: "What are your payment milestones for custom development?",
    answer: "For projects under ₹15,000, we work with maximum trust: 100% payment is due only after the website or application is deployed and tested. For projects above ₹15,000, we structure milestone payments: 10% kickoff advance, 20% midpoint sprint demo, and 70% upon final production sign-off and delivery.",
    category: "Payments"
  },
  {
    question: "What happens if we find bugs or need revisions post-launch?",
    answer: "Every custom build includes two complimentary revision cycles and a 14-day post-launch bug warranty ensuring all scoped features run smoothly. For subscription partners, ongoing bug fixes, performance monitoring, and content updates are continuously handled with priority SLA response.",
    category: "Warranty & Support"
  },
  {
    question: "How quickly can we launch our platform?",
    answer: "Landing pages and brand websites are delivered within 5–7 business days. Custom dashboards, B2B portals, and full web applications generally launch within 2–4 weeks depending on database complexity and custom integrations.",
    category: "Timelines"
  }
];

export const FAQAccordion: React.FC<{ items?: FAQItem[] }> = ({ items }) => {
  const list = items ?? faqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="divide-y divide-stone-200 border-y border-stone-200">
      {list.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between py-6 text-left gap-6 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-base sm:text-lg font-semibold text-slate-900">{faq.question}</span>
              <ChevronDown className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-slate-900" : ""}`} />
            </button>
            {isOpen && (
              <p className="pb-6 pr-12 text-slate-500 leading-relaxed">{faq.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
};
