/** Plain-language marketing copy per platform. Customer-facing; technical detail stays in services.ts / serviceDetailsExtras.ts. */
export interface PlainCopy {
  headline: string;
  sub: string;
  short: string;
  /** tailwind classes: surfaces and actions are shared; only the icon (ring) carries the product colour */
  accent: { soft: string; solid: string; text: string; ring: string };
}

export const plainCopy: Record<string, PlainCopy> = {
  chatbox: {
    headline: "WhatsApp Business API with one shared inbox for your whole team",
    sub: "Send bulk WhatsApp broadcasts, automate replies and let your sales and support team answer every customer from one official, green-tick-ready WhatsApp number. 0% markup on Meta charges.",
    short: "Official WhatsApp Business API, bulk broadcasts and a shared team inbox on one number.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-emerald-100 text-emerald-700" },
  },
  chatsy: {
    headline: "Employee WhatsApp monitoring: every sales chat and call on one screen",
    sub: "Link your team's company phones with a quick QR scan and see every customer conversation live. Deleted messages stay saved, leads stay with the company, and no follow-up gets missed.",
    short: "Monitor every employee WhatsApp chat and call log from one dashboard.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-orange-100 text-orange-700" },
  },
  vendorflow: {
    headline: "WhatsApp inventory automation: vendors send stock, your catalog updates itself",
    sub: "Vendors post stock, rates and Excel price lists in WhatsApp like they always do. VendorFlow reads them, updates your inventory and website, and marks items sold the moment a vendor says so. No data entry.",
    short: "Vendor stock and price lists from WhatsApp update your inventory automatically.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-amber-100 text-amber-700" },
  },
  "crm-erp": {
    headline: "CRM with GST billing: leads, invoices and accounts in one dashboard",
    sub: "Every WhatsApp enquiry becomes a lead your team follows up. When the deal closes, a numbered GST invoice is made in one click, TDS and vendor payouts are worked out, and your real profit shows on the dashboard. No more Excel sheets passed around the office.",
    short: "Lead management CRM with GST invoicing, TDS and vendor ledgers in one dashboard.",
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

export const defaultCopy: PlainCopy = plainCopy.chatbox;

export const getStartedSteps = [
  { title: "Tell us what you need", body: "Message us on WhatsApp. We learn about your team and workflow, then suggest the right plan." },
  { title: "We set it up for you", body: "Our engineer sets up and connects everything, usually within 24–48 hours." },
  { title: "Your team goes live", body: "Everyone starts working from day one, and we stay on WhatsApp for support." },
];

/** Customer-friendly feature cards. Same facts as services.ts, without the jargon. */
export const plainFeatures: Record<string, { title: string; desc: string }[]> = {
  chatbox: [
    { title: "Whole team on one number", desc: "Many people reply from the same official WhatsApp number, each from their own computer." },
    { title: "Private team notes", desc: "Leave notes inside a chat for your colleagues. The customer never sees them." },
    { title: "No double replies", desc: "You can see when a teammate is already typing, so two people never answer the same customer." },
    { title: "Chats go to the right person", desc: "New chats are shared out automatically between your sales and support teams." },
    { title: "Bulk WhatsApp broadcasts", desc: "Send offers, updates and reminders to thousands of opted-in customers at once with WhatsApp's approved message templates." },
    { title: "Official WhatsApp Business API", desc: "Your number runs on Meta's official WhatsApp Cloud API, with help applying for the green tick. No ban risk from unofficial tools." },
    { title: "Automatic replies", desc: "Away messages, quick canned replies and automation rules answer common questions and tag chats for you." },
    { title: "Leads from Click-to-WhatsApp ads", desc: "People who tap your Facebook or Instagram ad land in the shared inbox, ready for your sales team." },
    { title: "Order and cart reminders", desc: "Send order confirmations, COD confirmations, delivery updates and abandoned cart reminders from your store through our API." },
    { title: "Reports and analytics", desc: "See delivered and read rates for every campaign, plus how fast each agent replies." },
    { title: "Connects to your CRM", desc: "New conversations and contact details are saved straight to your CRM, Google Sheets or your own database." },
  ],
  chatsy: [
    { title: "Every WhatsApp number on one screen", desc: "See all your employees' WhatsApp chats together in one manager dashboard, instead of checking phone by phone." },
    { title: "Connect a phone in 10 seconds", desc: "Each employee scans a QR code from their own link, the same way as WhatsApp Web. No app to install on the phone." },
    { title: "Messages show up live", desc: "Every message sent or received appears on your screen as it happens, with a live message ticker." },
    { title: "Deleted messages are kept", desc: "Even if a message is deleted on the phone, you still have a safe copy in your own database." },
    { title: "Call logs and recordings", desc: "See calls made to customers next to the chat, and play back recordings where they are enabled." },
    { title: "Keyword alerts", desc: "Get flagged when words like 'payment', 'discount', 'cash' or 'UPI' come up, so offline deals and wrong promises are caught early." },
    { title: "Sort chats by team", desc: "Tag phones by Field Sales, Support, a region or Accounts, and give each manager access only to their team." },
    { title: "Leads stay with the company", desc: "When an employee leaves or changes phone, every customer chat and follow-up stays in your archive." },
    { title: "Flat price per plan", desc: "Plans cover 2, 6 or 15 phones at one monthly price. No per-message charges." },
  ],
  vendorflow: [
    { title: "Reads normal vendor messages", desc: "A vendor types an item, rate and discount the way they usually do. VendorFlow turns it into a clean inventory entry." },
    { title: "Bulk Excel and CSV price lists", desc: "Vendors drop a spreadsheet in WhatsApp, with a caption like 'Less 15%', and thousands of items update in seconds." },
    { title: "Mark items sold instantly", desc: "A vendor types \"Sold\" with the item, and it is removed from your website and portals so it can't be sold twice." },
    { title: "Your price, worked out for you", desc: "Set your margin or commission rules once. Every vendor rate gets your selling price automatically." },
    { title: "Vendor ledger on WhatsApp", desc: "Vendors type 'Statement' and get a PDF of stock added, items sold and payouts due, straight away." },
    { title: "Hundreds of suppliers, kept separate", desc: "Every vendor's stock, rates and sales stay separate, even across hundreds of WhatsApp groups." },
    { title: "Understands Hinglish", desc: "Short forms, typos and informal Hinglish texts work too, so vendors don't have to change how they write." },
    { title: "Confirms in the group", desc: "The bot replies in the vendor's group to confirm what was added or sold, so nothing is missed." },
    { title: "Syncs with your website and CRM", desc: "Inventory changes go live on your website, and Pro pushes them to your CRM or database through webhooks." },
  ],
  "crm-erp": [
    { title: "Every lead in one list", desc: "Enquiries from WhatsApp, your website and phone calls land in one lead list, so nothing gets lost in someone's chat." },
    { title: "Assign and follow up", desc: "Hand each lead to a salesperson, set follow-up reminders and see who is working on what." },
    { title: "GST invoice in one click", desc: "Make B2B invoices with the buyer's GSTIN or B2C bills straight from the order, numbered in order with no gaps or duplicates." },
    { title: "TDS handled", desc: "When a business buyer deducts TDS, record it on the order and track the pending TDS certificate in accounts." },
    { title: "Credit notes and refunds", desc: "Cancellations and part refunds create a credit note linked to the original invoice, so your books stay correct." },
    { title: "Vendor payouts and ledgers", desc: "Vendor cost on each sale goes to that supplier's ledger, so you always know what you owe whom." },
    { title: "Your real profit", desc: "See sales, vendor cost and net profit for today, this week or this month on one dashboard." },
    { title: "The right access for each person", desc: "Separate logins for owners, sales, accounts and logistics. Sales staff never see vendor rates or your margin." },
    { title: "Reports your CA can use", desc: "Export leads, invoices, credit notes and ledgers to Excel or PDF, with state-wise and staff-wise sales reports." },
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

/** Optional long-form explainer shown under the features. Written around the terms people search for. */
export const plainExplainer: Record<string, { heading: string; paragraphs: string[]; terms: string[] }> = {
  "crm-erp": {
    heading: "What is a CRM with GST billing?",
    paragraphs: [
      "Most growing businesses in India run sales on WhatsApp and billing in Excel or a separate billing app. Leads sit in different people's phones, follow-ups get missed, invoice numbers clash when two people bill at once, and at month end someone retypes everything for the CA.",
      "A CRM with GST billing puts both jobs in one place. Business CRM tracks every lead from the first message to a closed deal, then makes the GST invoice from that same order. TDS, credit notes, vendor payouts and your profit on each sale are worked out from the same data, so nothing is typed twice and the owner sees the real numbers every day.",
      "The Plus and Pro plans run on the same system that powers the live Numberwale.com admin panel for daily sales, GST invoices and vendor payouts. During setup we add your business name, products, tax rates and staff roles, so your team can start on day one.",
    ],
    terms: [
      "CRM software",
      "Lead management software",
      "Sales CRM",
      "WhatsApp CRM",
      "GST billing software",
      "GST invoice software",
      "TDS tracking",
      "Credit notes",
      "Vendor ledger",
      "Role-based staff access",
      "CRM for small business",
      "ERP for small business",
    ],
  },
  vendorflow: {
    heading: "What is WhatsApp inventory automation?",
    paragraphs: [
      "In Indian wholesale and distribution, vendors don't log in to inventory software. They send stock, rates and price lists on WhatsApp, and someone in your office copies it all into Excel or your website by hand. That takes hours, prices go out of date, and items that were already sold still show as available.",
      "WhatsApp inventory automation removes that copying. VendorFlow sits in your vendor WhatsApp groups, reads every stock message and Excel file, and updates your inventory and website on its own. When a vendor marks something sold, it disappears everywhere at once, which stops double selling. Vendors keep working the way they already do.",
      "VendorFlow runs the Numberwale.com vendor network live, processing thousands of items from more than 100 supplier groups. During setup we configure it for your own item names, units and price formats.",
    ],
    terms: [
      "WhatsApp inventory management",
      "Vendor stock management",
      "Supplier price list automation",
      "Multi-vendor inventory",
      "Bulk Excel upload",
      "Stock update bot",
      "Mark sold on WhatsApp",
      "No double selling",
      "Vendor-wise pricing",
      "Margin and commission rules",
      "Vendor ledger statement",
      "WhatsApp group automation",
      "Wholesalers and distributors",
      "Inventory sync to website",
    ],
  },
  chatsy: {
    heading: "What is employee WhatsApp monitoring, and how do you do it the right way?",
    paragraphs: [
      "Most Indian sales teams sell on WhatsApp, but each executive works from their own phone. The owner cannot see which leads got a reply, what price was promised, or which chats were deleted. Employee WhatsApp monitoring software brings every company number into one dashboard so managers can see conversations, call logs and follow-ups across the whole team.",
      "ChatSy connects each company phone through WhatsApp's Linked Devices feature, the same QR scan used for WhatsApp Web. Nothing is installed on the phone, and nothing runs in hiding: the employee scans the code themselves and the linked device is visible in their WhatsApp settings.",
      "Use it on company-owned numbers and phones, and tell your team before you start. Under India's Digital Personal Data Protection Act, 2023, employers are expected to give clear notice, monitor only for a stated business purpose, limit who can see the data and how long it is kept. A one-page monitoring policy signed by each employee covers this. Check the details with your legal adviser.",
    ],
    terms: [
      "Employee WhatsApp monitoring",
      "WhatsApp team monitor",
      "WhatsApp tracking for sales teams",
      "Monitor multiple WhatsApp numbers",
      "Manager dashboard",
      "Call log tracking",
      "Call recording",
      "Deleted message backup",
      "Keyword alerts",
      "Lead leakage",
      "Missed follow-ups",
      "Chat export",
      "Role-based access",
      "DPDP Act 2023",
    ],
  },
  chatbox: {
    heading: "What is the WhatsApp Business API?",
    paragraphs: [
      "The WhatsApp Business API (now called the WhatsApp Cloud API) is Meta's official way for businesses to message customers at scale. The free WhatsApp Business app works on one phone with a few linked devices. The API has no such limit: your whole team can reply from one number, you can send bulk broadcasts to opted-in customers, and you can automate replies and connect WhatsApp to your CRM.",
      "ChatBox is the software that sits on top of the API. You get a shared team inbox, broadcast campaigns, automation rules and reports, and we handle the Meta setup: business verification, display name approval, message template approval and the green tick application.",
      "Meta charges for template messages by category (marketing, utility and authentication). Replies to a customer within 24 hours of their last message are free. With ChatBox you pay Meta's official rates with 0% markup, plus one flat monthly plan price with no per-user charges.",
    ],
    terms: [
      "WhatsApp Business API",
      "WhatsApp Cloud API",
      "Shared team inbox",
      "Bulk WhatsApp messages",
      "WhatsApp broadcast",
      "WhatsApp marketing",
      "Green tick verification",
      "Message templates",
      "WhatsApp automation",
      "Click-to-WhatsApp ads",
      "Abandoned cart recovery",
      "COD order confirmation",
      "WhatsApp CRM",
      "Multi-agent WhatsApp",
    ],
  },
};
