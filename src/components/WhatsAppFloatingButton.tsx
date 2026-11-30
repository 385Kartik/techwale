import React from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={companyContact.socials.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-xs shadow-[var(--shadow-lift)] transition-[color,background-color,box-shadow,opacity] duration-300"
      aria-label="Direct WhatsApp Chat"
    >
      <WhatsAppIcon className="w-4 h-4" />
      <span className="hidden sm:inline text-[11px] font-semibold">Chat on WhatsApp</span>
    </a>
  );
};
