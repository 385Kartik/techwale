import React from "react";
import { Database, Globe, Bot, Zap } from "lucide-react";
import { plainCopy, defaultCopy } from "@/data/plainCopy";

const logos: Record<string, string> = {
  chatbox: "/brand/chatbox-logo.jpg",
  chatsy: "/brand/chatsy-logo.jpg",
  vendorflow: "/brand/vendorflow-logo.jpg",
  "crm-erp": "/brand/crm-erp-logo.jpg",
  storefront: "/brand/webcraft-logo.jpg",
  "ai-customer-bot": "/brand/ai-sales-bot-logo.jpg",
  "browser-extension": "/brand/price-checker-logo.jpg",
};

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "crm-erp": Database,
  storefront: Globe,
  "ai-customer-bot": Bot,
  "browser-extension": Zap,
};

/** Product brand mark: renders the product's wordmark logo, falling back to a tinted icon. */
export const ProductIcon: React.FC<{ id: string }> = ({ id }) => {
  const { ring } = (plainCopy[id] ?? defaultCopy).accent;
  const Icon = icons[id] ?? Zap;
  return (
    <span
      className={`h-11 shrink-0 rounded-xl flex items-center justify-center overflow-hidden ${
        logos[id] ? "w-28 bg-white ring-1 ring-black/10 px-2 py-1.5" : `w-11 ${ring}`
      }`}
    >
      {logos[id] ? <img src={logos[id]} alt="" className="w-full h-full object-contain" /> : <Icon className="w-5 h-5" />}
    </span>
  );
};
