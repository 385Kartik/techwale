import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCheck, ChevronRight, RotateCcw } from "lucide-react";
import { companyContact } from "@/data/company";
import { WhatsAppIcon } from "@/components/Icons";
import { servicesData } from "@/data/services";
import { plainCopy, defaultCopy } from "@/data/plainCopy";

/** The problem each platform solves, in the customer's own words. */
export const problems: Record<string, string> = {
  chatbox: "My whole team needs to reply from one number",
  chatsy: "I want to see my sales team's chats",
  vendorflow: "Updating vendor stock takes all day",
  "crm-erp": "Leads and GST bills are stuck in spreadsheets",
  storefront: "I need a fast online store",
  "ai-customer-bot": "Customers message us after hours",
  "browser-extension": "We check competitor prices by hand",
};

const Tick = () => <CheckCheck className="inline w-3.5 h-3.5 text-sky-500 ml-1 -mb-0.5" aria-hidden="true" />;
const time = "10:41";

/**
 * Hero product finder styled as a WhatsApp business chat.
 * The visitor taps a reply button; the "business" answers with the platform that fits.
 */
export const ChatFinder: React.FC = () => {
  const [picked, setPicked] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!picked) return;
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 900);
    return () => clearTimeout(t);
  }, [picked]);

  useEffect(() => {
    const el = scroller.current;
    if (el && picked) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [picked, typing]);

  const service = servicesData.find((s) => s.id === picked);
  const copy = picked ? plainCopy[picked] ?? defaultCopy : null;

  return (
    <div className="w-full max-w-[420px] mx-auto rounded-[20px] bg-white p-2 shadow-[0_30px_60px_-30px_rgba(80,52,14,0.45),0_0_0_1px_rgba(23,19,15,0.06)]">
      <div className="rounded-[14px] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 bg-leaf text-white">
          <span className="w-9 h-9 rounded-full bg-white text-leaf font-display font-bold flex items-center justify-center">T</span>
          <div className="leading-tight">
            <div className="text-sm font-semibold">TechWale</div>
            <div className="text-xs text-white/80">{typing ? "typing…" : "online"}</div>
          </div>
        </div>

        <div ref={scroller} className="wa-wall h-[500px] lg:h-[580px] overflow-y-auto px-3 py-4 flex flex-col gap-2 [&>*]:shrink-0" aria-live="polite">
          <p className="self-center px-2 py-1 rounded bg-white/80 text-[11px] text-slate-600">Today</p>

          <div className="self-start max-w-[85%] rounded-lg rounded-tl-sm bg-white px-3 py-2 text-[14px] leading-snug shadow-sm">
            Namaste 🙏 What is slowing your business down? Pick one and I will show you the right tool.
            <span className="ml-2 text-[10px] text-slate-400">{time}</span>
          </div>

          {!picked && (
            <>
              <p className="self-center mt-1 px-2.5 py-1 rounded-md bg-haldi text-[12px] font-semibold text-ink chat-pop">
                Tap the one that sounds like you
              </p>
              <div className="self-stretch flex flex-col gap-1.5 mt-1">
                {servicesData.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setPicked(s.id)}
                    style={{ animationDelay: `${150 + i * 70}ms` }}
                    className={`chat-pop group w-full flex items-center gap-3 text-left rounded-lg bg-white px-3 py-2.5 text-[14px] font-medium text-ink shadow-sm ring-1 ring-transparent hover:ring-leaf hover:bg-[#f3fbf6] transition-colors cursor-pointer ${i === 0 ? "nudge" : ""}`}
                  >
                    <span className="w-6 h-6 shrink-0 rounded-full bg-leaf/10 text-leaf text-[12px] font-bold flex items-center justify-center group-hover:bg-leaf group-hover:text-white transition-colors">
                      {i + 1}
                    </span>
                    <span className="flex-1">{problems[s.id]}</span>
                    <ChevronRight className="w-4 h-4 text-leaf/60 group-hover:text-leaf" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </>
          )}

          {picked && service && copy && (
            <>
              <div className="self-end max-w-[85%] rounded-lg rounded-tr-sm bg-bubble px-3 py-2 text-[14px] leading-snug shadow-sm chat-pop">
                {problems[picked]}
                <span className="ml-2 text-[10px] text-slate-500">
                  {time}
                  <Tick />
                </span>
              </div>

              {typing ? (
                <div className="self-start flex gap-1 px-3 py-3 rounded-lg rounded-tl-sm bg-white shadow-sm" aria-label="typing">
                  <span className="typing-dot" />
                  <span className="typing-dot" style={{ animationDelay: "150ms" }} />
                  <span className="typing-dot" style={{ animationDelay: "300ms" }} />
                </div>
              ) : (
                <>
                  <div className="self-start max-w-[85%] rounded-lg rounded-tl-sm bg-white px-3 py-2 text-[14px] leading-snug shadow-sm chat-pop">
                    You need <strong>{service.shortName}</strong>. {copy.short}
                    <span className="ml-2 text-[10px] text-slate-400">{time}</span>
                  </div>
                  <div className="self-start w-[85%] rounded-lg rounded-tl-sm bg-white overflow-hidden shadow-sm chat-pop">
                    <img
                      src={service.image}
                      alt={`${service.shortName} screenshot`}
                      onLoad={() => scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" })}
                      className="w-full h-28 object-cover object-top"
                    />
                    <div className="p-3">
                      <div className="font-display text-lg font-bold leading-tight">{service.shortName}</div>
                      <div className="text-[13px] text-slate-600">from {service.plans[0]?.monthlyFee}{service.plans[0]?.setupFee === "Free" ? ", no setup fee" : ""}</div>
                    </div>
                    <Link
                      to={`/services/${service.id}`}
                      className="flex items-center justify-center gap-1.5 border-t border-black/5 py-2.5 text-[13px] font-semibold text-leaf hover:bg-[#f3fbf6] transition-colors"
                    >
                      See how it works <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(`Hi TechWale! ${problems[service.id]}. I want to know about ${service.shortName}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 border-t border-black/5 py-2.5 text-[13px] font-semibold text-leaf hover:bg-[#f3fbf6] transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" /> Ask us on WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPicked(null)}
                    className="self-start inline-flex items-center gap-1.5 rounded-lg bg-white/80 px-3 py-1.5 text-[12px] font-medium text-slate-600 hover:bg-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Ask something else
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
