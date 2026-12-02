import React from "react";
import { Database, Globe, Bot, Zap } from "lucide-react";
import { plainCopy, defaultCopy } from "@/data/plainCopy";

const logos: Record<string, string> = {
  chatbox: "/brand/chatbox-logo.webp",
  chatsy: "/brand/chatsy-logo.webp",
  vendorflow: "/brand/vendorflow-logo.webp",
};

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "crm-erp": Database,
  storefront: Globe,
  "ai-customer-bot": Bot,
  "browser-extension": Zap,
};

/** Square product mark: the brand logo where one exists, otherwise an icon in the product's colour. */
export const ProductIcon: React.FC<{ id: string }> = ({ id }) => {
  const { ring } = (plainCopy[id] ?? defaultCopy).accent;
  const Icon = icons[id] ?? Zap;
  return (
    <span className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center overflow-hidden ${logos[id] ? "bg-white ring-1 ring-black/5 p-1" : ring}`}>
      {logos[id] ? <img src={logos[id]} alt="" className="w-full h-full object-contain" /> : <Icon className="w-5 h-5" />}
    </span>
  );
};
