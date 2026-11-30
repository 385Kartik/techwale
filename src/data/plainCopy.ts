/** Plain-language marketing copy per platform. Customer-facing; technical detail stays in services.ts / serviceDetailsExtras.ts. */
export interface PlainCopy {
  headline: string;
  sub: string;
  short: string;
  /** tailwind classes: surfaces and actions are shared; only the icon (ring) carries the product colour */
  accent: { soft: string; solid: string; text: string; ring: string };
}

export const plainCopy: Record<string, PlainCopy> = {
  waveconnect: {
    headline: "One WhatsApp number. Your whole team replying together",
    sub: "Stop passing one phone around. Your sales and support team answer customers from their own computers, all on your official WhatsApp number.",
    short: "A shared WhatsApp inbox for your whole team, on one official number.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-emerald-100 text-emerald-700" },
  },
  teamwa: {
    headline: "See every sales chat and call in one place",
    sub: "Link your team's office phones with a quick QR scan and watch conversations live. Nothing gets deleted and nothing goes off the record.",
    short: "Watch every employee WhatsApp chat and call from one screen.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-orange-100 text-orange-700" },
  },
  vendorflow: {
    headline: "Vendors send stock on WhatsApp. Your catalog updates itself",
    sub: "Vendors post stock lists or Excel sheets in WhatsApp. VendorFlow reads them, updates your database and marks items sold the moment a vendor says so.",
    short: "Vendor stock updates straight from WhatsApp, with no data entry.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-amber-100 text-amber-700" },
  },
  "crm-erp": {
    headline: "Leads, GST invoices and payments, all in one place",
    sub: "Replace scattered spreadsheets with one dashboard that tracks your leads, issues GST invoices and keeps your accounts clean.",
    short: "Leads, GST invoicing and ledgers in a single dashboard.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-sky-100 text-sky-700" },
  },
  storefront: {
    headline: "A fast online store your customers enjoy using",
    sub: "Search thousands of products instantly, pay with UPI or card, and get order updates on WhatsApp.",
    short: "A quick online store with instant search and easy checkout.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-violet-100 text-violet-700" },
  },
  "ai-customer-bot": {
    headline: "A WhatsApp assistant that answers customers 24/7",
    sub: "It replies to common questions, suggests products with real prices and hands serious buyers to your team, even at 3 AM.",
    short: "An AI assistant that replies to customers on WhatsApp around the clock.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-rose-100 text-rose-700" },
  },
  "browser-extension": {
    headline: "Compare competitor prices with one click",
    sub: "A Chrome extension that checks prices on Amazon, Flipkart and Croma and fills repetitive forms for your team.",
    short: "Check prices across marketplaces and automate repetitive web work.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-cyan-100 text-cyan-700" },
  },
};

export const defaultCopy: PlainCopy = plainCopy.waveconnect;

export const getStartedSteps = [
  { title: "Tell us what you need", body: "Message us on WhatsApp. We learn about your team and workflow, then suggest the right plan." },
  { title: "We set it up for you", body: "Our engineer sets up and connects everything, usually within 24–48 hours." },
  { title: "Your team goes live", body: "Everyone starts working from day one, and we stay on WhatsApp for support." },
];

/** Customer-friendly feature cards. Same facts as services.ts, without the jargon. */
export const plainFeatures: Record<string, { title: string; desc: string }[]> = {
  waveconnect: [
    { title: "Whole team on one number", desc: "Many people reply from the same official WhatsApp number, each from their own computer." },
    { title: "Private team notes", desc: "Leave notes inside a chat for your colleagues. The customer never sees them." },
    { title: "No double replies", desc: "You can see when a teammate is already typing, so two people never answer the same customer." },
    { title: "Chats go to the right person", desc: "New chats are shared out automatically between your sales and support teams." },
    { title: "Send offers to many customers", desc: "Send updates and offers to your contacts using WhatsApp's approved message templates." },
    { title: "Connects to your database", desc: "New conversations and contact details are saved straight to your own system." },
  ],
  teamwa: [
    { title: "One screen for every phone", desc: "See all your employees' WhatsApp chats together in a single web dashboard." },
    { title: "Connect a phone in 10 seconds", desc: "Each employee scans a QR code from their own link. No app to install." },
    { title: "Sort chats by team", desc: "Group chats by tags like Field Sales, Support, a region or Accounts." },
    { title: "Messages show up live", desc: "Every message sent or received appears on your screen as it happens." },
    { title: "Deleted messages are kept", desc: "Even if a message is deleted on the phone, you still have a safe copy in your own database." },
    { title: "No per-phone charges", desc: "Connect all your office phones for one flat monthly price." },
  ],
  vendorflow: [
    { title: "Reads normal vendor messages", desc: "A vendor can type a price and discount the way they usually do. VendorFlow understands it." },
    { title: "Upload an Excel sheet", desc: "Vendors drop a spreadsheet in WhatsApp and your whole catalog updates." },
    { title: "Mark items sold instantly", desc: "A vendor types \"Sold\" with the number, and the item is removed everywhere so it can't be sold twice." },
    { title: "Statements on WhatsApp", desc: "Vendors ask for their account statement in chat and get a PDF back straight away." },
    { title: "Handles hundreds of suppliers", desc: "Every vendor's stock stays separate, even with hundreds of suppliers." },
    { title: "Understands messy messages", desc: "It also works with Hinglish, short forms and informal texts, so vendors don't have to change how they write." },
  ],
  "crm-erp": [
    { title: "Track every lead", desc: "Follow an enquiry from the first WhatsApp message to a closed deal." },
    { title: "GST invoices in order", desc: "Tax invoices are numbered and calculated for you, so they stay compliant." },
    { title: "Know your real profit", desc: "TDS, vendor payouts and your margin on each sale are worked out automatically." },
    { title: "Fix mistakes cleanly", desc: "Credit notes and adjustments keep your balances correct." },
    { title: "The right access for each person", desc: "Separate logins for owners, sales, accounts and logistics, so everyone sees only what they need." },
    { title: "A full history", desc: "See every change to stock, prices and orders, and who made it." },
  ],
  storefront: [
    { title: "Instant search", desc: "Customers find what they want in a catalog of thousands of products without waiting." },
    { title: "Easy to manage", desc: "Update categories, banners and offers yourself, with stock kept up to date." },
    { title: "Easy payments", desc: "Customers pay with UPI, cards, NetBanking, Razorpay or PhonePe." },
    { title: "Order updates on WhatsApp", desc: "Customers get order confirmation and delivery updates on WhatsApp." },
    { title: "Made for phones", desc: "The store looks and works well on mobile, where most customers shop." },
    { title: "Easy to find on Google", desc: "Pages are set up so they show up properly in Google and when shared on social media." },
  ],
  "ai-customer-bot": [
    { title: "Replies day and night", desc: "Customers get an answer in seconds, even at 3 AM." },
    { title: "Knows your products", desc: "It looks at your live catalog and suggests the right products with the correct prices." },
    { title: "Simple button menus", desc: "Customers tap options to check prices, book a consultation or track an order." },
    { title: "Hands over to your team", desc: "When a customer needs a person, your agent takes over with the full chat history." },
    { title: "Saves leads for you", desc: "The customer's name, number and what they want are added to your CRM automatically." },
    { title: "Hindi, Hinglish and English", desc: "It talks to customers in the language they use, in a natural way." },
  ],
  "browser-extension": [
    { title: "Compare prices across sites", desc: "See prices for the same product on Amazon, Flipkart and Croma side by side." },
    { title: "Works with the latest Chrome", desc: "Built to current Chrome standards, so it runs smoothly and is easy on battery." },
    { title: "Save details in one click", desc: "Capture the product name, price, stock and specs straight into your database." },
    { title: "Forms fill themselves", desc: "Cut the time spent on dealer orders and bulk portal entries by up to 80%." },
    { title: "Your tools on any supplier site", desc: "Add your company's own lookup tools right on top of supplier portals." },
  ],
};
