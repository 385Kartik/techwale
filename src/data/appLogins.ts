/**
 * Where customers log in to each platform. Shown in the header "Log in" menu, the mobile menu and the footer.
 * Change a domain here and every place updates.
 */
export const appLogins: { id: string; name: string; url: string }[] = [
  { id: "waveconnect", name: "WaveConnect", url: "https://chats.techwale.in" },
  { id: "teamwa", name: "TeamWA Panel", url: "https://teamwa.techwale.in" },
  { id: "vendorflow", name: "VendorFlow", url: "https://vendorflow.techwale.in" },
  { id: "crm-erp", name: "Business CRM", url: "https://crm.techwale.in" },
  { id: "storefront", name: "Storefront Web", url: "https://store.techwale.in" },
  { id: "ai-customer-bot", name: "AI Sales Bot", url: "https://bot.techwale.in" },
  { id: "browser-extension", name: "Chrome Extension", url: "https://extension.techwale.in" },
];

export const loginHost = (url: string) => url.replace(/^https?:\/\//, "");
