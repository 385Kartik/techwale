import React from "react";
import { MessageSquare } from "lucide-react";
import { companyContact } from "@/data/company";

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={companyContact.socials.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-[0_10px_30px_rgba(5,150,105,0.35)] transition-all duration-300 hover:scale-105"
      aria-label="Direct WhatsApp Chat"
    >
      <MessageSquare className="w-4 h-4 fill-white text-white" />
      <span className="hidden sm:inline font-mono tracking-wider uppercase text-[11px] font-semibold">Chat on WhatsApp</span>
    </a>
  );
};
