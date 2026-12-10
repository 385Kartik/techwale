import React from "react";
import { Database, Globe, Bot, Zap } from "lucide-react";
import { plainCopy, defaultCopy } from "@/data/plainCopy";

const logos: Record<string, string> = {
  chatbox: "/brand/chatbox-logo-96.webp",
  chatsy: "/brand/chatsy-logo-96.webp",
  vendorflow: "/brand/vendorflow-logo-96.webp",
  "crm-erp": "/brand/crm-erp-logo-96.webp",
  storefront: "/brand/webcraft-logo-96.webp",
  "ai-customer-bot": "/brand/ai-sales-bot-logo-96.webp",
  "browser-extension": "/brand/price-checker-logo-96.webp",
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
      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center overflow-hidden ${
        logos[id] ? "bg-white ring-1 ring-black/10 p-1" : ring
      }`}
    >
      {logos[id] ? <img src={logos[id]} width={96} height={96} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain" /> : <Icon className="w-5 h-5" />}
    </span>
  );
};
