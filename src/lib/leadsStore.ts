import { plainFeatures } from "@/data/plainCopy";

export type LeadStatus = "New" | "Contacted" | "Demo Scheduled" | "Closed";

export interface LeadRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  products: string[];
  deliverables: string[];
  source: "popup" | "contact";
  status: LeadStatus;
  notes?: string;
}

export interface PopupProductOption {
  id: string;
  label: string;
  tagline: string;
  deliverables: string[];
}

export const POPUP_PRODUCTS: PopupProductOption[] = [
  {
    id: "chatbox",
    label: "ChatBox (Team Inbox)",
    tagline: "My whole team needs to reply from one number",
    deliverables: [
      ...(plainFeatures.chatbox?.map((f) => f.title) ?? []),
      "Official Meta WhatsApp Cloud API (0% markup)",
    ],
  },
  {
    id: "chatsy",
    label: "ChatSy (Sales Monitor)",
    tagline: "I want to see my sales team's chats",
    deliverables: plainFeatures.chatsy?.map((f) => f.title) ?? [],
  },
  {
    id: "vendorflow",
    label: "VendorFlow (Stock Bot)",
    tagline: "Updating vendor stock takes all day",
    deliverables: plainFeatures.vendorflow?.map((f) => f.title) ?? [],
  },
  {
    id: "crm-erp",
    label: "Business CRM & GST ERP",
    tagline: "Leads and GST bills are stuck in spreadsheets",
    deliverables: plainFeatures["crm-erp"]?.map((f) => f.title) ?? [],
  },
  {
    id: "storefront",
    label: "WebCraft (E-Commerce)",
    tagline: "I need a fast online store with UPI",
    deliverables: plainFeatures.storefront?.map((f) => f.title) ?? [],
  },
  {
    id: "ai-customer-bot",
    label: "AI Sales Bot (24/7)",
    tagline: "Customers message us after hours",
    deliverables: plainFeatures["ai-customer-bot"]?.map((f) => f.title) ?? [],
  },
  {
    id: "browser-extension",
    label: "PriceChecker (Chrome Extension)",
    tagline: "Compare competitor prices & auto-fill forms",
    deliverables: plainFeatures["browser-extension"]?.map((f) => f.title) ?? [],
  },
  {
    id: "custom-software",
    label: "Custom Software / Something else",
    tagline: "Bespoke CRM, ERP, API or workflow automation",
    deliverables: [
      "Custom CRM / ERP tailored to your workflow",
      "Tally, Razorpay, Shopify or Zoho integration",
      "Dedicated private PostgreSQL database",
      "Click-to-WhatsApp Meta Ads funnel",
      "Direct Mumbai engineer support",
    ],
  },
];

const STORAGE_KEY = "techwale_leads_v1";
const WEBHOOK_URL = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_LEADS_WEBHOOK_URL;

const readLocal = (): LeadRecord[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocal = (leads: LeadRecord[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // ignore storage quota errors
  }
};

export const getLeads = (): LeadRecord[] => readLocal();

export const hasRemoteWebhook = (): boolean => Boolean(WEBHOOK_URL);

export async function fetchRemoteLeads(): Promise<LeadRecord[] | null> {
  if (!WEBHOOK_URL) return null;
  try {
    const res = await fetch(WEBHOOK_URL, { method: "GET" });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data)) return data as LeadRecord[];
    if (Array.isArray(data?.leads)) return data.leads as LeadRecord[];
    return null;
  } catch {
    return null;
  }
}

export async function saveLead(
  input: Omit<LeadRecord, "id" | "createdAt" | "status">
): Promise<LeadRecord> {
  const record: LeadRecord = {
    ...input,
    id: `tw_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "New",
  };

  const existing = readLocal();
  writeLocal([record, ...existing]);

  if (WEBHOOK_URL) {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch {
      // local copy is already saved
    }
  }

  return record;
}

export function updateLeadStatus(id: string, status: LeadStatus): LeadRecord[] {
  const next = readLocal().map((l) => (l.id === id ? { ...l, status } : l));
  writeLocal(next);
  return next;
}

export function deleteLead(id: string): LeadRecord[] {
  const next = readLocal().filter((l) => l.id !== id);
  writeLocal(next);
  return next;
}

export function exportLeadsCsv(leads: LeadRecord[]): void {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const headers = ["Date", "Name", "Email", "Phone", "Products", "Selected Features", "Source", "Status"];
  const rows = leads.map((l) => [
    esc(new Date(l.createdAt).toLocaleString("en-IN")),
    esc(l.name),
    esc(l.email),
    esc(`${l.countryCode} ${l.phone}`.trim()),
    esc(l.products.join("; ")),
    esc(l.deliverables.join("; ")),
    esc(l.source),
    esc(l.status),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `techwale-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
