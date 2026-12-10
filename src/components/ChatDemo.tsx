import React, { useEffect, useState } from "react";
import { CheckCheck, Zap } from "lucide-react";

type Msg =
  | { kind: "in" | "out"; text: string; time: string }
  | { kind: "sys"; text: string };

const script: Msg[] = [
  { kind: "in", text: "Hello, is the 5 kg pack available?", time: "10:41" },
  { kind: "sys", text: "Auto-assigned to Sales · Riya" },
  { kind: "out", text: "Yes, it is in stock ✅ Price is ₹1,499.", time: "10:41" },
  { kind: "in", text: "Great! Please send the GST bill.", time: "10:42" },
  { kind: "out", text: "Bill sent 🧾 You can pay on the link.", time: "10:42" },
];

/** Looping fake WhatsApp conversation used as the hero visual. Purely illustrative. */
export const ChatDemo: React.FC = () => {
  const [count, setCount] = useState(2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(script.length);
      return;
    }
    const t = setTimeout(
      () => setCount((c) => (c >= script.length ? 2 : c + 1)),
      count >= script.length ? 3800 : 1500
    );
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div className="relative w-full max-w-[380px] mx-auto rounded-3xl bg-white p-2 shadow-[var(--shadow-lift)]">
      <div className="rounded-2xl overflow-hidden bg-[#efe8dc]">
        {/* header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-white">
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-semibold">S</div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900 leading-tight">Your Business</div>
            <div className="text-xs text-emerald-600 leading-tight">● online · 4 agents on this number</div>
          </div>
        </div>

        {/* messages */}
        <div className="h-[360px] px-3 py-4 flex flex-col justify-end gap-3 overflow-hidden">
          {script.slice(0, count).map((m, i) =>
            m.kind === "sys" ? (
              <div key={i} className="self-center inline-flex items-center gap-2 px-2 py-1 rounded bg-white/70 text-[11px] font-medium text-slate-600 chat-pop">
                <Zap className="w-3 h-3 text-orange-500" /> {m.text}
              </div>
            ) : (
              <div
                key={i}
                className={`chat-pop max-w-[82%] px-3 py-2 rounded-xl text-[13.5px] leading-snug shadow-sm ${
                  m.kind === "out"
                    ? "self-end bg-[#d9fdd3] text-slate-800 rounded-br-sm"
                    : "self-start bg-white text-slate-800 rounded-bl-sm"
                }`}
              >
                {m.text}
                <span className="ml-2 inline-flex items-center gap-0.5 text-[10px] text-slate-500 align-bottom">
                  {m.time}
                  {m.kind === "out" && <CheckCheck className="w-3 h-3 text-sky-500" />}
                </span>
              </div>
            )
          )}
          {count > 0 && count < script.length && (
            <div className="self-start flex gap-1 px-3 py-3 rounded-2xl rounded-bl-sm bg-white shadow-sm">
              <span className="typing-dot" />
              <span className="typing-dot" style={{ animationDelay: "150ms" }} />
              <span className="typing-dot" style={{ animationDelay: "300ms" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
