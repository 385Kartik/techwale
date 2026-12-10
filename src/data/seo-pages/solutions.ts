import type { SolutionContent } from "./types";

export const solutions: SolutionContent[] = [
  {
    path: "/whatsapp-crm",
    h1: "WhatsApp CRM for teams that",
    accent: "sell on WhatsApp",
    sub: "Your customers already talk to you on WhatsApp. TechWale turns those chats into a proper sales system: every lead gets an owner, every follow-up gets a reminder and every deal ends in a GST bill.",
    features: [
      { title: "Every chat becomes a lead", desc: "New WhatsApp and Instagram enquiries land in one shared inbox and are assigned to a salesperson straight away." },
      { title: "Owners, notes and tags", desc: "Each customer has one owner. Colleagues leave private notes inside the chat that the customer never sees." },
      { title: "Follow-ups that don't slip", desc: "Leads carry a status, a source and a reminder. Untouched leads move to someone who will call back." },
      { title: "Website and JustDial leads too", desc: "Form fills and JustDial enquiries come into the same CRM, so WhatsApp is not a separate island." },
      { title: "Orders, payments, GST bills", desc: "Close the deal and raise the GST invoice from the same dashboard. Your CA gets a separate login." },
      { title: "Official WhatsApp Business API", desc: "Runs on Meta's Cloud API, so the whole team works from one verified number without ban risk." },
    ],
    sections: [
      {
        heading: "What a WhatsApp CRM actually does",
        body: [
          "A CRM is the record of who your customers are, what they asked for and what happens next. A **WhatsApp CRM** builds that record from WhatsApp itself, because that is where Indian customers ask for prices, send photos and say yes.",
          "Without one, leads live on individual phones. A salesperson leaves, and the chats leave with them. Two people reply to the same customer with two different prices. A hot enquiry from Saturday night is forgotten by Monday.",
          "With one, the business owns the conversation. Chats are shared, assigned and followed up from a single screen, and the history stays with the company.",
        ],
      },
      {
        heading: "How TechWale puts it together",
        body: [
          "Most WhatsApp tools stop at the inbox. Most CRMs treat WhatsApp as an add-on. TechWale runs both as one system, so you can start small and add what you need:",
        ],
        bullets: [
          "[ChatBox](/services/chatbox) is the shared inbox on the official WhatsApp Business API, with Instagram DMs, chatbot, broadcasts, and lead and appointment tracking on Pro.",
          "[Business CRM](/services/crm-erp) adds lead assignment, reminders, JustDial and website leads, orders, payments and GST billing.",
          "[Vani AI](/services/ai-customer-bot) answers customers in Hindi, Hinglish and English at any hour and passes serious buyers to your team.",
          "[ChatSy](/services/chatsy) is for teams that still sell from their own company phones: managers see every chat and call log in one dashboard.",
        ],
      },
      {
        heading: "Signs your team has outgrown the WhatsApp Business app",
        bullets: [
          "More than two people need to reply from the same business number.",
          "You can't say how many enquiries came in last week, or how many were answered.",
          "Customers complain that nobody got back to them.",
          "Leads go cold when a salesperson is on leave or quits.",
          "Price lists and quotes go out from personal numbers you can't see.",
        ],
        body: [
          "If two or more of these are true, a WhatsApp CRM pays for itself in the first month of leads it stops you from losing.",
        ],
      },
      {
        heading: "What to check before you choose any WhatsApp CRM",
        bullets: [
          "**Official API.** It should connect through Meta's WhatsApp Business Platform, not WhatsApp Web automation that can get the number blocked.",
          "**Who owns the data.** You should be able to export your contacts and chats at any time.",
          "**Meta charges passed at cost.** Ask whether message charges are billed at Meta's rates or with a markup.",
          "**Indian billing.** GST invoices, INR pricing and support in your working hours.",
          "**Setup help.** Business verification, display name approval and template approval are where most teams get stuck.",
        ],
        body: [
          "Our full checklist is in the [WhatsApp CRM buying guide](/guides/how-to-choose-a-whatsapp-crm).",
        ],
      },
      {
        heading: "Live in 24 to 48 hours",
        steps: [
          { title: "Tell us how your team sells", body: "A short WhatsApp call: who replies, where leads come from and what happens after a sale." },
          { title: "We connect your number", body: "We set up the WhatsApp Business API, Meta business verification, display name and your first message templates." },
          { title: "Your team starts working", body: "Agents log in, chats are assigned and reminders run from day one. We stay on WhatsApp for support." },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best WhatsApp CRM for a small business in India?",
        answer:
          "The right one runs on the official WhatsApp Business API, lets several people reply from one number, assigns every lead an owner, and bills in INR with GST. TechWale ChatBox starts at ₹1,199 a month on yearly billing for up to 5 team members, with no setup fee, and Business CRM adds GST billing from ₹999 a month.",
      },
      {
        question: "Can I use a WhatsApp CRM with my existing number?",
        answer:
          "Yes. An existing number can be moved to the WhatsApp Business API. It then stops working in the WhatsApp or WhatsApp Business app on the phone, so many businesses keep a separate number for personal use. We guide you through the move.",
      },
      {
        question: "Is a WhatsApp CRM the same as the WhatsApp Business app?",
        answer:
          "No. The WhatsApp Business app is built for one person on one phone (plus linked devices). A WhatsApp CRM uses the WhatsApp Business API so a whole team can share one number, with assignment, reports, chatbots and campaigns.",
      },
      {
        question: "Can a WhatsApp CRM connect to Zoho CRM or my own software?",
        answer:
          "ChatBox has APIs and webhooks for syncing contacts and messages, and our engineers build custom integrations. If you already run Zoho CRM, see our guide on Zoho CRM WhatsApp integration for the options.",
      },
      {
        question: "Do I pay Meta separately?",
        answer:
          "Meta charges per delivered template message by category, and from 1 October 2026 for customer-service replies beyond 1,000 per number each month. With ChatBox you pay these at Meta's official rates with 0% markup, on top of your plan.",
      },
    ],
    related: ["/whatsapp-team-inbox", "/whatsapp-business-api", "/guides/how-to-choose-a-whatsapp-crm", "/guides/zoho-crm-whatsapp-integration", "/industries/real-estate"],
    waText: "Hi TechWale! I want a WhatsApp CRM for my team. Please share a demo.",
  },
  {
    path: "/whatsapp-business-api",
    h1: "Official WhatsApp Business API,",
    accent: "set up for you",
    sub: "We take your business from a single phone to Meta's official WhatsApp Cloud API: verification, display name, templates and a team inbox that works on day one.",
    features: [
      { title: "Meta's official Cloud API", desc: "Your number connects directly to Meta's WhatsApp Business Platform. No unofficial tools, no ban risk." },
      { title: "Verification handled", desc: "We prepare Meta business verification, display name approval and the green tick (now blue badge) application." },
      { title: "Templates approved", desc: "We write your first marketing and utility templates in a way Meta approves." },
      { title: "Shared team inbox", desc: "Up to 10 people reply from one number on our plans, more on a custom plan." },
      { title: "Chatbot and campaigns", desc: "Auto-replies, a menu chatbot, broadcasts and drip follow-ups to opted-in customers." },
      { title: "0% markup on Meta charges", desc: "You pay Meta's official per-message rates. Your plan covers the software." },
    ],
    sections: [
      {
        heading: "WhatsApp Business app vs WhatsApp Business API",
        body: [
          "The free WhatsApp Business app is built for one owner on one phone. It is fine until a second person needs to reply, or you need to message a thousand customers who asked for updates.",
          "The **WhatsApp Business API** (Meta calls it the WhatsApp Business Platform) has no app of its own. You use it through software like [ChatBox](/services/chatbox), which gives your team a shared inbox, chatbot, broadcasts and reports on one verified number.",
          "The detailed difference, including what you lose and gain, is in our guide [WhatsApp Business app vs API](/guides/whatsapp-business-app-vs-api).",
        ],
      },
      {
        heading: "What you need to get started",
        bullets: [
          "A phone number that can receive an SMS or call for verification. For a standard setup it must not be active on the WhatsApp app at the time of connection.",
          "A Meta Business Portfolio (earlier called Business Manager). We help you create one if you don't have it.",
          "Business documents for verification, such as GST certificate, Udyam registration or utility bill in the business name.",
          "A website or public page that shows the business name.",
        ],
      },
      {
        heading: "What it costs",
        body: [
          "There are two parts. **Meta's charges** are per delivered template message, by category: marketing, utility and authentication. Since 1 October 2026, customer-service replies are also charged after the first 1,000 per number each month. The current India rates and worked examples are in our [WhatsApp Business API pricing guide](/guides/whatsapp-business-api-pricing-india).",
          "**Your software plan** is separate. ChatBox starts at ₹1,199 a month on yearly billing for up to 5 team members, with no setup fee. See [all plans](/pricing).",
        ],
      },
      {
        heading: "Rules that keep your number healthy",
        bullets: [
          "Message only people who opted in to hear from you on WhatsApp.",
          "Send marketing templates people actually want. Blocks and reports lower your quality rating.",
          "Reply quickly. Fast replies keep the conversation inside the customer service window.",
          "Start with smaller sends and grow. Meta raises your [messaging limit](/guides/whatsapp-messaging-limits) as quality stays high.",
        ],
        body: ["More on this in [why WhatsApp blocks business numbers and how to avoid it](/guides/whatsapp-business-number-banned)."],
      },
      {
        heading: "Setup in three steps",
        steps: [
          { title: "Share your details", body: "Business name, number and documents on WhatsApp. We check them before anything is submitted." },
          { title: "We connect and verify", body: "We link the number to the Cloud API, submit verification and the display name, and draft templates." },
          { title: "Go live", body: "Your team logs in to ChatBox, the chatbot is switched on and your first campaign is ready to send." },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I get the WhatsApp Business API in India?",
        answer:
          "Through a Meta partner or software provider that connects your number to Meta's WhatsApp Cloud API. TechWale handles the connection, Meta business verification, display name approval and first templates, usually within 24 to 48 hours once documents are ready.",
      },
      {
        question: "Is the WhatsApp Business API free?",
        answer:
          "Access is free from Meta, but Meta charges per delivered template message and, from 1 October 2026, for customer-service replies beyond 1,000 a month per number. You also need software to use it, since the API has no app. ChatBox plans start at ₹1,199 a month on yearly billing.",
      },
      {
        question: "Can I keep using my number on the WhatsApp app after moving to the API?",
        answer:
          "With a standard setup, no: the number leaves the app and your team uses it through ChatBox on computers and phones. Meta also has a Coexistence option for numbers already on the WhatsApp Business app, which not every setup supports. Ask us about your number before you move it.",
      },
      {
        question: "How many messages can I send a day?",
        answer:
          "Meta sets a messaging limit: how many unique customers your business can send templates to in a moving 24 hours, shared across all your numbers. New businesses start at 250, reach 2,000 once Meta business verification is done, and then rise automatically to 10,000, 100,000 and unlimited as you send high-quality messages.",
      },
      {
        question: "Do I get the green tick with the API?",
        answer:
          "Not automatically. The verified badge (earlier a green tick, now blue) is granted by Meta to notable businesses. We prepare and submit the application, and Meta decides.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-green-tick", "/guides/whatsapp-business-api-pricing-india", "/guides/whatsapp-business-app-vs-api", "/whatsapp-broadcast"],
    waText: "Hi TechWale! I want the official WhatsApp Business API for my business.",
  },
  {
    path: "/whatsapp-team-inbox",
    h1: "One WhatsApp number,",
    accent: "your whole team on it",
    sub: "Sales, support and accounts reply from the same official number, each on their own login. Every chat has an owner, and nobody steps on anyone's reply.",
    features: [
      { title: "Separate logins", desc: "Each person works from their own computer or phone, on the same business number." },
      { title: "Assign every chat", desc: "Send a chat to the right person or team, so every customer has one owner." },
      { title: "Private notes", desc: "Discuss a customer inside the chat. The customer never sees it." },
      { title: "Instagram DMs in the same place", desc: "WhatsApp and Instagram messages arrive in one inbox." },
      { title: "Auto-replies after hours", desc: "Greeting, away and holiday messages go out on their own." },
      { title: "AI summaries", desc: "Read a long chat in two lines before you take it over (Growth and Pro)." },
    ],
    sections: [
      {
        heading: "Why one phone stops working",
        body: [
          "The WhatsApp Business app allows a few linked devices, but everyone sees everything and nobody owns anything. Two people reply to one customer. A chat everyone saw is answered by no one. When the phone holder is on leave, the business goes quiet.",
          "A **WhatsApp team inbox** fixes this by moving the number to the [official WhatsApp Business API](/whatsapp-business-api) and giving every team member a seat in one shared inbox.",
        ],
      },
      {
        heading: "How chats flow through the inbox",
        steps: [
          { title: "Customer messages your number", body: "From an ad, your website button, a QR code or a saved contact." },
          { title: "The chatbot greets and sorts", body: "It answers common questions and asks what the customer needs, like sales, support or accounts." },
          { title: "The right person picks it up", body: "The chat is assigned to an agent or team. Notes and history are right there." },
          { title: "Follow-up stays on record", body: "Tags, notes and the full conversation stay with the business, even if the agent leaves." },
        ],
      },
      {
        heading: "Team inbox or employee monitoring?",
        body: [
          "They solve different problems. A team inbox is for when customers message **one business number**. If your salespeople each use **their own company phone** and you need to see those chats, that is [ChatSy](/services/chatsy): every employee's WhatsApp on one manager dashboard, linked by QR scan.",
          "Many of our customers run both: ChatBox for inbound enquiries, ChatSy for the field sales team.",
        ],
      },
      {
        heading: "Plans by team size",
        bullets: [
          "**Starter:** up to 5 team members, one WhatsApp or Instagram channel, ₹1,199 a month billed yearly.",
          "**Growth:** up to 7 members, multiple channels, AI summaries and drip campaigns, ₹1,499 a month billed yearly.",
          "**Pro:** up to 10 members, voice calls, lead and appointment management, ₹1,899 a month billed yearly.",
        ],
        body: ["No setup fee. Larger teams get a custom plan. Full details on the [pricing page](/pricing)."],
      },
    ],
    faqs: [
      {
        question: "Can multiple people use one WhatsApp number at the same time?",
        answer:
          "Yes, on the WhatsApp Business API through a team inbox such as ChatBox. Each person has their own login and chats are assigned so two people don't reply to the same customer.",
      },
      {
        question: "How many agents can share one WhatsApp number?",
        answer:
          "ChatBox plans cover 5, 7 or 10 team members, and we set up a custom plan for larger teams. The WhatsApp Business API itself does not limit the number of agents.",
      },
      {
        question: "Can agents reply from their mobile phones?",
        answer: "Yes. ChatBox works in a browser on computers and phones, so agents can reply on the move.",
      },
      {
        question: "What happens to chats when an employee leaves?",
        answer:
          "Nothing is lost. Chats belong to the business number, not the employee. You remove their login and reassign their customers to someone else.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-chatbot", "/whatsapp-business-api", "/industries/education"],
    waText: "Hi TechWale! I want a WhatsApp team inbox so my team can reply from one number.",
  },
  {
    path: "/whatsapp-chatbot",
    h1: "A WhatsApp chatbot that",
    accent: "talks like your shop",
    sub: "Answer prices, timings, stock and order status at 3 AM, in the language your customers type in. Serious buyers go straight to a person on your team.",
    features: [
      { title: "Hindi, Hinglish and English", desc: "Customers type the way they talk. Vani AI understands and answers in kind." },
      { title: "Answers from your catalogue", desc: "Products, prices, offers and policies come from your own business details." },
      { title: "Hands over to humans", desc: "When a customer is ready to buy, the chat goes to your team with the context." },
      { title: "Menu bots for simple flows", desc: "Greetings, FAQs and button menus in ChatBox for businesses that want fixed answers." },
      { title: "You stay in control", desc: "Pause the bot, switch it off, or whitelist numbers it should never answer." },
      { title: "Leads into your CRM", desc: "Growth creates CRM leads and recognises existing customers." },
    ],
    sections: [
      {
        heading: "Two kinds of WhatsApp chatbot",
        body: [
          "A **menu chatbot** follows fixed buttons: 1 for prices, 2 for timings, 3 to talk to us. It is predictable and comes with every [ChatBox](/services/chatbox) plan.",
          "An **AI chatbot** reads what the customer actually wrote, like \"bhaiya 2 BHK ka rate kya hai Andheri mein\", and answers from your information. That is [Vani AI](/services/ai-customer-bot).",
          "Most businesses start with a menu bot for greetings and add AI once the enquiry volume makes manual replies slow.",
        ],
      },
      {
        heading: "What businesses automate first",
        bullets: [
          "Price and availability questions, which are most of the inbound chats for shops and distributors.",
          "Store timings, location and delivery areas.",
          "Order status and COD confirmation.",
          "Appointment and site-visit booking.",
          "Collecting name, city and requirement before a salesperson calls.",
        ],
      },
      {
        heading: "How Vani AI is priced",
        body: [
          "Plans start at ₹1,299 a month on yearly billing, plus AI credits from ₹200 for 2,000 credits. Credits are used by AI replies, so you only pay more when the bot is doing more work. See [Vani AI plans](/services/ai-customer-bot).",
        ],
      },
      {
        heading: "Rules for a bot customers don't hate",
        bullets: [
          "Always offer a way to reach a person.",
          "Keep answers short. Two lines beat a paragraph on a phone.",
          "Don't let the bot promise discounts or delivery dates it can't keep.",
          "Read a sample of bot chats every week and fix wrong answers.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a WhatsApp chatbot reply in Hindi?",
        answer: "Yes. Vani AI understands and replies in Hindi, Hinglish and English, including informal spelling and short forms.",
      },
      {
        question: "Do I need the WhatsApp Business API for a chatbot?",
        answer:
          "For a chatbot on your business number, yes. Bots that automate the WhatsApp app or WhatsApp Web break Meta's terms and put the number at risk. ChatBox and Vani AI run on the official API.",
      },
      {
        question: "Will the chatbot reply to my personal contacts?",
        answer: "Not if you whitelist them. You can also pause the bot for any chat or switch it off completely.",
      },
      {
        question: "How long does it take to set up?",
        answer: "Usually 24 to 48 hours once we have your catalogue, prices and common questions.",
      },
    ],
    related: ["/whatsapp-team-inbox", "/whatsapp-crm", "/industries/ecommerce-d2c", "/industries/wholesale-distribution"],
    waText: "Hi TechWale! I want a WhatsApp chatbot for my business.",
  },
  {
    path: "/whatsapp-broadcast",
    h1: "WhatsApp campaigns that",
    accent: "reach and get replies",
    sub: "Send offers, reminders and updates to opted-in customers on Meta's official API, with templates that get approved and replies that land in your team inbox.",
    features: [
      { title: "Official, not grey-market", desc: "Campaigns go through Meta's WhatsApp Business Platform, so your number stays safe." },
      { title: "Templates written for approval", desc: "We draft marketing and utility templates Meta approves, with images, buttons and variables." },
      { title: "Segments and tags", desc: "Send to the right list: city, product interest, past buyers or new leads." },
      { title: "Drip follow-ups", desc: "Timed messages after an enquiry or purchase (Growth and Pro)." },
      { title: "Replies in the inbox", desc: "When a customer replies to a campaign, it lands with your team, not in a void." },
      { title: "Meta rates at cost", desc: "You pay Meta's per-message rate with 0% markup." },
    ],
    sections: [
      {
        heading: "Broadcast lists vs API campaigns",
        body: [
          "The WhatsApp Business app's broadcast lists only reach people who saved your number, and you send them by hand. That caps most businesses at a few hundred people.",
          "API campaigns reach every customer who opted in, whether they saved your number or not, using **message templates** that Meta approves in advance. You can personalise them with the customer's name, order number or city.",
        ],
      },
      {
        heading: "What a campaign costs",
        body: [
          "Meta charges per delivered message by category. In India, a marketing message costs ₹0.8631 and a utility message ₹0.1150 (plus 18% GST), as listed on Meta's rate card in December 2026. A 5,000-customer festive offer is about ₹4,316 in Meta charges before GST.",
          "Full breakdown with examples: [WhatsApp Business API pricing in India](/guides/whatsapp-business-api-pricing-india).",
        ],
      },
      {
        heading: "Templates that work",
        bullets: [
          "Lead with the benefit in the first line. The preview is all most people read.",
          "One clear button: View offer, Book visit, Reply YES.",
          "Use variables for the name and the specific product. Generic blasts get blocked.",
          "Keep utility messages (order updates, reminders) free of promotions, or Meta will reclassify them as marketing.",
        ],
        body: ["Ready-made examples are in our [WhatsApp template guide](/guides/whatsapp-message-templates)."],
      },
      {
        heading: "Protecting your number while you grow",
        body: [
          "Every send affects your quality rating. Message people who asked to hear from you, make it easy to opt out, and grow volume step by step. Read [why business numbers get restricted](/guides/whatsapp-business-number-banned) before your first big campaign.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I send bulk WhatsApp messages without getting banned?",
        answer:
          "Use the official WhatsApp Business API with approved templates, send only to customers who opted in, give them a way to opt out and increase volume gradually. Bulk senders that automate WhatsApp Web are what get numbers banned.",
      },
      {
        question: "How many messages can I send in a broadcast?",
        answer:
          "Meta's messaging limit caps how many unique customers you can send templates to in 24 hours: 250 for a new business, 2,000 after business verification, then 10,000, 100,000 and unlimited as quality stays high. Replies inside an open customer service window don't count.",
      },
      {
        question: "Can I send images and buttons in a broadcast?",
        answer: "Yes. Templates can carry an image, video or document, plus call-to-action or quick-reply buttons.",
      },
      {
        question: "Are WhatsApp marketing messages charged in India?",
        answer:
          "Yes. Meta charges per delivered marketing message, ₹0.8631 per message plus GST as of December 2026. Utility and authentication messages are cheaper.",
      },
    ],
    related: ["/whatsapp-business-api", "/guides/whatsapp-message-templates", "/guides/whatsapp-business-api-pricing-india", "/guides/click-to-whatsapp-ads", "/industries/ecommerce-d2c"],
    waText: "Hi TechWale! I want to run WhatsApp broadcast campaigns from my official number.",
  },
  {
    path: "/whatsapp-green-tick",
    h1: "WhatsApp green tick,",
    accent: "now the blue badge",
    sub: "Meta replaced the green tick with a blue verified badge. We check if your business qualifies, prepare the application and set up the official API it needs.",
    features: [
      { title: "Eligibility check first", desc: "We look at your brand's public presence before you apply, so you don't waste a rejection." },
      { title: "API number setup", desc: "Official Business Account review needs a number on the WhatsApp Business API." },
      { title: "Business verification", desc: "Meta business verification with your GST or registration documents." },
      { title: "Press and links prepared", desc: "We gather the public links Meta looks for when it judges notability." },
      { title: "Display name approved", desc: "Your WhatsApp display name matched to your brand so it passes review." },
      { title: "Reapply with a plan", desc: "If Meta says no, we tell you what to build before the next try." },
    ],
    sections: [
      {
        heading: "Green tick, blue tick: what changed",
        body: [
          "For years a verified WhatsApp business showed a green tick. Meta has since moved WhatsApp to the same **blue verified badge** used on Facebook and Instagram. People still search for the green tick, but the badge you will get today is blue.",
          "There are two routes. An **Official Business Account** is granted by Meta to notable brands on the WhatsApp Business API, at no fee. **Meta Verified for Business** is a paid subscription that also gives a blue badge, with its own eligibility rules.",
        ],
      },
      {
        heading: "What Meta looks at",
        bullets: [
          "Meta business verification completed for your company.",
          "A number on the WhatsApp Business API with a display name that matches your brand.",
          "Notability: coverage of your brand in independent news or publications, not paid or sponsored articles.",
          "A consistent brand across your website and social profiles.",
          "Two-step verification turned on for the number.",
        ],
      },
      {
        heading: "How we help",
        steps: [
          { title: "Check", body: "We review your public presence and tell you honestly whether to apply now or build first." },
          { title: "Set up", body: "We move your number to the [official WhatsApp Business API](/whatsapp-business-api) and complete business verification." },
          { title: "Apply", body: "We submit the Official Business Account request with the strongest links you have." },
        ],
      },
      {
        heading: "Without the badge, you can still look official",
        body: [
          "A verified business, an approved display name, a profile photo, business description, website and address already tell customers they are talking to the real company. Most of our customers start selling on the API long before they get a badge.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I get the green tick on WhatsApp Business?",
        answer:
          "The green tick is now a blue verified badge. You get it either as an Official Business Account, which Meta grants to notable brands on the WhatsApp Business API, or through the paid Meta Verified for Business subscription. Both need Meta business verification first.",
      },
      {
        question: "Is the WhatsApp green tick free?",
        answer:
          "The Official Business Account route has no fee from Meta. Meta Verified for Business is a paid subscription. Your WhatsApp Business API software plan is separate.",
      },
      {
        question: "How long does verification take?",
        answer:
          "Meta says a business verification decision may take up to 14 working days; see our guide to [Meta business verification documents](/guides/meta-business-verification-india). The Official Business Account decision is Meta's and can take longer.",
      },
      {
        question: "Can a small business get the badge?",
        answer:
          "It's harder, because Meta looks for independent press coverage of the brand. Small businesses can still verify their business and get an approved display name, which customers see in every chat.",
      },
    ],
    related: ["/whatsapp-business-api", "/whatsapp-crm", "/guides/whatsapp-business-app-vs-api", "/guides/meta-business-verification-india"],
    waText: "Hi TechWale! I want help with the WhatsApp green tick / verified badge.",
  },
];
