import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { servicesData } from "@/data/services";
import { getStartedSteps } from "@/data/plainCopy";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { saveLead } from "@/lib/leadsStore";
import { Phone, Mail, MapPin, Check } from "lucide-react";

const field =
  "w-full px-4 py-3 rounded-lg bg-paper-2 ring-1 ring-black/10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white";
const label = "block text-sm font-medium text-slate-800 mb-2";

export const ContactPage: React.FC = () => {
  const [sentUrl, setSentUrl] = useState("");

  // There is no backend: the form writes the enquiry into a WhatsApp message the visitor sends.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      "Hi TechWale! Here is my enquiry.",
      `Name: ${value("name")}`,
      value("company") && `Business: ${value("company")}`,
      value("phone") && `Phone: ${value("phone")}`,
      value("email") && `Email: ${value("email")}`,
      `Interested in: ${value("product")}`,
      `Need: ${value("message")}`,
    ].filter(Boolean);
    const url = `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    void saveLead({
      name: value("name"),
      email: value("email") || "—",
      countryCode: "",
      phone: value("phone") || "—",
      products: [value("product") || "General Enquiry"],
      deliverables: value("message") ? [value("message")] : [],
      source: "contact",
    });
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  };

  const contacts = [
    { icon: <WhatsAppIcon className="w-5 h-5" />, title: "WhatsApp", text: "Fastest reply", href: companyContact.socials.whatsapp, ic: "bg-emerald-600 text-white" },
    { icon: <Phone className="w-5 h-5" />, title: "Call us", text: companyContact.phonePrimary, href: `tel:${companyContact.phonePrimary.replace(/\s+/g, "")}`, ic: "bg-white text-slate-700" },
    { icon: <Mail className="w-5 h-5" />, title: "Email", text: companyContact.email, href: `mailto:${companyContact.email}`, ic: "bg-white text-slate-700" },
    { icon: <MapPin className="w-5 h-5" />, title: companyContact.location, text: companyContact.hours.replace(/\s*\(.*\)$/, ""), href: "", ic: "bg-white text-slate-700" },
  ];

  return (
    <div className="w-full bg-paper text-ink">
      <section className="relative -mt-[68px] sm:-mt-[72px] bg-paper overflow-hidden">
        <FluidGradientBackground />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 pt-32 sm:pt-40 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 min-w-0">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.08]">
              Let's talk about <span className="font-display-serif text-[1.08em] text-chili-ink">your business</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Tell us what you want to fix or build. We reply within one business day with a clear plan and price.
            </p>

            <ul className="mt-10 space-y-5">
              {contacts.map((c) => {
                const body = (
                  <>
                    <span className={`w-11 h-11 shrink-0 rounded-lg flex items-center justify-center shadow-[var(--shadow-soft)] ${c.ic}`}>{c.icon}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{c.title}</span>
                      <span className="block text-sm text-slate-600 break-words">{c.text}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 hover:text-chili-ink">
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl bg-white p-6 sm:p-10 shadow-[var(--shadow-lift)]">
              <h2 className="text-2xl font-bold tracking-[-0.03em]">Tell us what you need</h2>
              <p className="mt-2 text-sm text-slate-500">It takes a minute. Your message opens in WhatsApp, ready to send.</p>

              {sentUrl ? (
                <div className="mt-8 rounded-xl bg-bubble p-8 text-center" role="status">
                  <Check className="w-8 h-8 mx-auto text-emerald-600" strokeWidth={2.5} />
                  <p className="mt-3 text-lg font-semibold">One last step</p>
                  <p className="mt-1 text-sm text-slate-600">Press send in WhatsApp and we will get your enquiry.</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a href={sentUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-leaf hover:bg-[#095c42] text-white text-sm font-semibold">
                      <WhatsAppIcon className="w-4 h-4" /> Open WhatsApp
                    </a>
                    <button type="button" onClick={() => setSentUrl("")} className="px-5 py-3 rounded-lg bg-white ring-1 ring-black/10 text-sm font-semibold cursor-pointer">
                      Edit my details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className={label}>Your name</label>
                    <input id="c-name" name="name" required autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={label}>Phone number</label>
                    <input id="c-phone" name="phone" type="tel" autoComplete="tel" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-company" className={label}>Business name <span className="text-slate-400">(optional)</span></label>
                    <input id="c-company" name="company" autoComplete="organization" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={label}>Email <span className="text-slate-400">(optional)</span></label>
                    <input id="c-email" name="email" type="email" autoComplete="email" className={field} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-product" className={label}>What are you interested in?</label>
                    <select id="c-product" name="product" className={field}>
                      <option>Not sure yet, suggest something</option>
                      {servicesData.map((s) => (
                        <option key={s.id}>{s.shortName}</option>
                      ))}
                      <option>A custom project</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className={label}>What do you need?</label>
                    <textarea id="c-message" name="message" required rows={4} placeholder="For example: 5 people reply to customers on one WhatsApp number…" className={`${field} resize-none`} />
                  </div>
                  <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-leaf hover:bg-[#095c42] text-white text-sm font-semibold transition-colors cursor-pointer">
                    <WhatsAppIcon className="w-4 h-4" /> Send on WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em]">What happens next</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            {getStartedSteps.map((s, i) => (
              <div key={s.title}>
                <div className="text-5xl font-semibold text-chili-ink">{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
