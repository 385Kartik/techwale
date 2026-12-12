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
    headline: "WhatsApp Business API and Instagram in one shared inbox for your team",
    sub: "Answer WhatsApp and Instagram chats from one inbox, run a chatbot for common questions and send campaigns from your official, green-tick-ready WhatsApp number. Plans from ₹1,199/mo with no setup fee.",
    short: "Official WhatsApp Business API and Instagram DMs in one shared team inbox, with chatbot and campaigns.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-emerald-100 text-emerald-700" },
  },
  chatsy: {
    headline: "Your team's WhatsApp numbers and groups in one shared inbox",
    sub: "Link each work number with a quick QR scan and handle customer chats and groups from one screen. Reply from the dashboard, keep leads with the company and give managers a clear view of employee WhatsApp conversations.",
    short: "All your team's WhatsApp chats, groups and call logs in one inbox.",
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
    sub: "Lead se lekar GST bill tak, ek hi jagah. Leads from your website and JustDial are assigned to your staff with reminders, and orders, payments and GST bills sit in the same dashboard. Your CA gets their own login. No more Excel sheets passed around the office.",
    short: "Lead management CRM with orders, payments and GST billing in one dashboard.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-sky-100 text-sky-700" },
  },
  storefront: {
    headline: "A fast online store your customers enjoy using",
    sub: "Search thousands of products instantly, pay with UPI or card, and get order updates on WhatsApp.",
    short: "A quick online store with instant search and easy checkout.",
    accent: { soft: "bg-stone-50", solid: "bg-slate-900 hover:bg-slate-800", text: "text-orange-700", ring: "bg-violet-100 text-violet-700" },
  },
  "ai-customer-bot": {
    headline: "Vani AI: a WhatsApp sales assistant that answers customers 24/7",
    sub: "Vani answers from your catalogue and offers, finds products with prices and passes serious buyers to your team, even at 3 AM. Plans from ₹1,299/mo plus AI credits, with no setup fee.",
    short: "Vani AI replies to customers on WhatsApp from your catalogue, around the clock.",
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
    { title: "WhatsApp and Instagram together", desc: "Instagram DMs land in the same inbox as WhatsApp chats, so your team works from one screen." },
    { title: "Private team notes", desc: "Leave notes inside a chat for your colleagues. The customer never sees them." },
    { title: "Chats go to the right person", desc: "Assign chats to your sales or support staff so every customer has an owner." },
    { title: "Chatbot and auto-replies", desc: "Greetings, away messages and answers to common questions go out without anyone typing." },
    { title: "Product catalogue in chat", desc: "Share your products inside WhatsApp so customers can browse and ask about them." },
    { title: "Broadcasts and drip campaigns", desc: "Send approved offers and timed follow-ups to opted-in customers (drip campaigns on Growth and Pro)." },
    { title: "AI chat summaries", desc: "Get a short summary of a long chat before you reply (Growth and Pro)." },
    { title: "Leads and appointments", desc: "Track leads and book appointments from the chat (Pro)." },
    { title: "WhatsApp voice calls", desc: "Take and make WhatsApp calls on your business number (Pro)." },
    { title: "Official WhatsApp Business API", desc: "Your number runs on Meta's official WhatsApp Cloud API, with help applying for the green tick. No ban risk from unofficial tools." },
  ],
  chatsy: [
    { title: "Every WhatsApp number in one inbox", desc: "All your team's work numbers appear together, so nobody has to check phone by phone." },
    { title: "Customer groups too", desc: "Read and answer WhatsApp group chats next to one-to-one chats, with the sender's name on each message." },
    { title: "Reply from the dashboard", desc: "Answer a customer from the same number they wrote to, where your access allows it." },
    { title: "Connect a phone in 10 seconds", desc: "Each employee scans a QR code from their own link, the same way as WhatsApp Web. No app to install on the phone." },
    { title: "Messages show up live", desc: "Every message sent or received appears on your screen as it happens, with a live message ticker." },
    { title: "Deleted messages are kept", desc: "Even if a message is deleted on the phone, you still have a safe copy in your own database." },
    { title: "Call logs and recordings", desc: "See calls made to customers next to the chat, and play back recordings where they are enabled." },
    { title: "Sort chats by team", desc: "Tag phones by Field Sales, Support, a region or Accounts, and give each manager access only to their team." },
    { title: "Leads stay with the company", desc: "When an employee leaves or changes phone, every customer chat and follow-up stays in your archive." },
    { title: "Simple plans by phones", desc: "Plans cover 5, 7 or 10 phones with every feature included. Add more phones for ₹149/mo each." },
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
    { title: "Leads assigned automatically", desc: "New leads go to the right salesperson, and untouched leads are reshuffled to someone else." },
    { title: "Follow-up reminders", desc: "Every lead gets a status, a source and a reminder, so no follow-up is missed." },
    { title: "Website and JustDial leads", desc: "Enquiries from your website form and JustDial come straight into the CRM." },
    { title: "Orders, payments and GST bills", desc: "Record orders and payments against each customer and make GST bills from the same screen." },
    { title: "A login for your CA", desc: "Your CA gets their own login to see bills, so nothing has to be retyped at month end." },
    { title: "The right access for each person", desc: "Set permissions for each staff role, so everyone sees only what they need." },
    { title: "Dashboard and lead reports", desc: "See leads by status, source and staff on one dashboard." },
    { title: "WhatsApp and ad reports", desc: "Gallabox WhatsApp integration and ad campaign reports (Sales + Billing and Complete)." },
    { title: "Vendors and online payments", desc: "Vendor accounts, commissions, Razorpay and PhonePe payments and website orders (Complete)." },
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
    { title: "Answers from your business", desc: "Vani replies using your business details, offers and catalogue, day and night." },
    { title: "Finds products for customers", desc: "Upload your catalogue or connect a feed, and Vani searches it to share products with prices." },
    { title: "Your team stays in control", desc: "Pause Vani, switch it on or off, or whitelist numbers it should not reply to." },
    { title: "Hands over to your team", desc: "When a customer needs a person, Vani forwards the chat to your agent (Growth and Pro)." },
    { title: "Leads in your CRM", desc: "Vani creates a lead in your CRM and recognises customers who have bought before (Growth and Pro)." },
    { title: "Office timings and holidays", desc: "Set working hours and holidays so customers get the right reply (Growth and Pro)." },
    { title: "Live store products and order status", desc: "Pro connects to your TechWale store for live products, related items, coupons and order status." },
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
      "A CRM with GST billing puts both jobs in one place. Business CRM assigns every lead, reminds your staff to follow up, and makes the GST bill from the same order. Payments and vendor commissions sit with the order too, so nothing is typed twice and the owner sees the real numbers every day.",
      "Setup starts with a 45-minute demo. We then note your requirements, set up the CRM, move your existing data and train your staff. After go-live we monitor everything for 7 days so your team settles in.",
    ],
    terms: [
      "CRM software",
      "Lead management software",
      "Sales CRM",
      "WhatsApp CRM",
      "GST billing software",
      "GST invoice software",
      "Lead auto-assignment",
      "JustDial leads",
      "CA login",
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
      "Lead leakage",
      "Missed follow-ups",
      "WhatsApp group chats",
      "Role-based access",
      "DPDP Act 2023",
    ],
  },
  chatbox: {
    heading: "What is the WhatsApp Business API?",
    paragraphs: [
      "The WhatsApp Business API (now called the WhatsApp Cloud API) is Meta's official way for businesses to message customers at scale. The free WhatsApp Business app works on one phone with a few linked devices. The API has no such limit: your whole team can reply from one number, you can send bulk broadcasts to opted-in customers, and you can automate replies and connect WhatsApp to your CRM.",
      "ChatBox is the software that sits on top of the API. You get a shared inbox for WhatsApp and Instagram, a chatbot, campaigns and lead tools, and we handle the Meta setup: business verification, display name approval, message template approval and the green tick application.",
      "Meta charges for template messages by category (marketing, utility and authentication). The first 1,000 customer-service replies per number each month are free; Meta charges for replies beyond that since 1 October 2026. With ChatBox you pay Meta's official rates with 0% markup, plus your plan price, with no setup fee.",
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
      "Instagram DM inbox",
    ],
  },
  "ai-customer-bot": {
    heading: "What is a WhatsApp AI sales bot?",
    paragraphs: [
      "Customers ask the same questions on WhatsApp all day: price, stock, timings, delivery. A WhatsApp AI sales bot reads each message and replies on its own using your business details and catalogue, so customers get an answer even when your team is busy or offline.",
      "Vani AI is TechWale's AI sales assistant. You load your business information, offers and catalogue, and Vani answers in Hindi, Hinglish or English. When a customer needs a person, Vani forwards the chat to your team and creates a lead in your CRM. Your team can pause it at any time.",
      "Plans are priced by features, and AI usage is billed as AI credits added to the plan. A credit is not the same as a reply: a long reply can use more credits than a short one. Ask us for a free trial with 50 credits to see how it works on your own questions.",
    ],
    terms: [
      "WhatsApp AI chatbot",
      "AI sales bot",
      "WhatsApp chatbot for business",
      "Catalogue search on WhatsApp",
      "Hinglish chatbot",
      "Lead capture",
      "Human handoff",
      "AI credits",
    ],
  },
};
