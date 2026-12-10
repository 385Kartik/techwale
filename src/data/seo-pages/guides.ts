import type { GuideContent } from "./types";

export const guides: GuideContent[] = [
  {
    path: "/guides/whatsapp-business-api-pricing-india",
    h1: "WhatsApp Business API pricing in India:",
    accent: "2026 rates in rupees",
    sub: "What Meta charges per message, what is free, what changed on 1 October 2026, the 31 December 2026 deadline for rupee billing and how to estimate your monthly bill.",
    answer:
      "Meta charges WhatsApp Business API messages per delivered message, by category. For India, a marketing message costs ₹0.8631 and a utility or authentication message ₹0.1150, plus 18% GST. Since 1 October 2026, customer-service replies are free for the first 1,000 per number each month and cost ₹0.1150 each after that. Your software plan is a separate cost.",
    sections: [
      {
        heading: "Per message, not per conversation",
        body: [
          "Until mid-2025 Meta charged for 24-hour conversations. Since **1 July 2025** it charges for each delivered template message instead. Messages your customers send you are never charged.",
        ],
      },
      {
        heading: "India rates by category",
        bullets: [
          "**Marketing:** ₹0.8631 per delivered message. Offers, launches, cart reminders, re-engagement.",
          "**Utility:** ₹0.1150 per delivered message. Order updates, payment receipts, appointment and fee reminders.",
          "**Authentication:** ₹0.1150 per delivered message. One-time passwords and login codes.",
          "**Service:** your team's or chatbot's own replies. First 1,000 per number each month free, then ₹0.1150 per delivered message.",
          "**GST:** 18% is added on Meta's invoice.",
        ],
        body: [
          "These are the rates on Meta's India rate card as of December 2026. Meta has said India rates do not change on 1 January 2027. Utility and authentication get volume discounts at high monthly volumes; marketing does not. Always check the current [Meta rate card](https://developers.facebook.com/docs/whatsapp/pricing) before budgeting.",
        ],
      },
      {
        heading: "What changed on 1 October 2026",
        body: [
          "Customer-service replies, the free-form messages you send inside 24 hours of a customer's last message, used to be free without limit. From **1 October 2026**, Meta charges ₹0.1150 for each one after the first **1,000 per business phone number per month**. Unused free replies do not carry over to the next month.",
          "Utility templates changed too. From July 2025 to September 2026 they were free when sent inside an open 24-hour window, such as an order confirmation right after a customer's message. Since 1 October 2026 they are charged at the utility rate there as well.",
          "Add a payment method for your WhatsApp account in Meta's Billing Hub. Without one, Meta delivers the first 1,000 service replies of the month and nothing after them.",
          "For most small and mid-size businesses, 1,000 free replies a month still covers daily support. High-volume support teams should now count service replies in their budget.",
        ],
      },
      {
        heading: "Billing in rupees: the 31 December 2026 deadline",
        body: [
          "Since **1 January 2026**, Meta bills India-based businesses and solution providers in rupees. If Meta bills you directly and your Sold-To country in Billing Hub is India, every WhatsApp messaging account in your business portfolio must move to INR by **31 December 2026**. From **1 January 2027**, Meta stops delivering messages from those accounts if they are still on another currency, such as USD.",
          "An account's currency cannot be changed after it is created, so Meta moves it with a Currency Migration API: it creates a new INR account, and you then add a payment method to it in Business Manager. If a provider handles your WhatsApp billing, ask them in writing to confirm that your account is on INR before the deadline. Running broadcasts or [order updates](/industries/ecommerce-d2c)? A blocked account in the first week of January means missed messages, so check now.",
        ],
      },
      {
        heading: "What is still free",
        bullets: [
          "Every message a customer sends you.",
          "The first 1,000 customer-service replies per number each month.",
          "Messages inside a free entry point window. It can last up to 7 days and opens when a customer messages you from a Click-to-WhatsApp ad on the Android or iPhone app and you reply within 24 hours.",
        ],
      },
      {
        heading: "Worked examples",
        bullets: [
          "**Festive offer to 5,000 customers:** 5,000 × ₹0.8631 = ₹4,316, plus GST ₹777, total about ₹5,093.",
          "**2,000 order updates a month:** 2,000 × ₹0.1150 = ₹230, plus GST ₹41, total about ₹271.",
          "**Clinic with 600 appointment reminders and 800 replies a month:** 600 × ₹0.1150 = ₹69 plus GST. The 800 replies fall inside the free 1,000.",
          "**Support team with 3,000 replies a month on one number:** 3,000 − 1,000 free = 2,000 × ₹0.1150 = ₹230, plus GST ₹41, total about ₹271.",
        ],
      },
      {
        heading: "Your software plan is the other half",
        body: [
          "The API has no app, so you need software for the inbox, chatbot and campaigns. [ChatBox](/services/chatbox) starts at ₹1,199 a month on yearly billing for up to 5 team members with no setup fee, and passes Meta charges at official rates with 0% markup. Ask any provider whether they add a markup on Meta's rates; it adds up quickly on campaigns.",
        ],
      },
      {
        heading: "How to keep the bill down",
        bullets: [
          "Keep order and payment messages strictly informational so they stay in the utility category.",
          "Send marketing to segments that bought or engaged recently, not your whole list.",
          "Use [Click-to-WhatsApp ads](/guides/click-to-whatsapp-ads) for acquisition; the free entry point window makes those conversations free for up to 7 days.",
          "Reply inside the 24-hour window. A service reply there can use your free 1,000; after the window closes, only a paid template can reach the customer.",
          "Answer in one complete message instead of five short ones. Past the free 1,000, every delivered reply is charged.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does one WhatsApp marketing message cost in India?",
        answer: "₹0.8631 per delivered message plus 18% GST, as listed on Meta's India rate card in December 2026.",
      },
      {
        question: "Are WhatsApp customer service replies free?",
        answer:
          "The first 1,000 customer-service replies per business number each month are free. Since 1 October 2026, Meta charges ₹0.1150 plus GST for each reply beyond that in India, as of December 2026.",
      },
      {
        question: "Is GST charged on WhatsApp Business API messages?",
        answer: "Yes. 18% GST is added to Meta's message charges in India.",
      },
      {
        question: "Do I pay for messages customers send me?",
        answer: "No. Meta never charges for messages a customer sends to your business.",
      },
      {
        question: "What happens if my WhatsApp account is not moved to INR billing by 31 December 2026?",
        answer:
          "For businesses billed by Meta whose Sold-To country is India, Meta stops delivering messages from accounts that are not on INR from 1 January 2027. Move every messaging account in your business portfolio to INR before then, or get your provider to confirm it is done.",
      },
    ],
    related: ["/whatsapp-business-api", "/whatsapp-broadcast", "/guides/whatsapp-message-templates", "/guides/click-to-whatsapp-ads", "/pricing"],
    waText: "Hi TechWale! I want to estimate my WhatsApp Business API cost.",
    published: "2026-12-05",
    readMinutes: 6,
  },
  {
    path: "/guides/whatsapp-business-app-vs-api",
    h1: "WhatsApp Business app vs API:",
    accent: "when to switch",
    sub: "The app is free and simple. The API is built for teams and scale. Here is exactly what changes and how to know it's time.",
    answer:
      "The WhatsApp Business app is free and built for one owner on one phone, with a few linked devices. The WhatsApp Business API is used through software, lets a whole team share one number, and adds chatbots, campaigns to opted-in customers and reports, with Meta charging per template message. Switch when more than one or two people handle chats or you need to message customers at scale.",
    sections: [
      {
        heading: "Side by side",
        bullets: [
          "**Who replies:** app, the owner plus a few linked devices sharing everything. API, many agents with their own logins and assigned chats.",
          "**Reaching customers:** app, broadcast lists only reach people who saved your number. API, approved templates reach every opted-in customer.",
          "**Automation:** app, a greeting, away message and quick replies. API, chatbots, AI replies, drip follow-ups and integrations.",
          "**Cost:** app, free. API, Meta's per-message charges plus a software plan.",
          "**Verification:** the verified badge for Official Business Accounts needs the API.",
        ],
      },
      {
        heading: "What you give up when you move",
        bullets: [
          "With a standard API setup, the number can no longer be used in the WhatsApp or WhatsApp Business app. Meta's Coexistence option, explained below, is the exception.",
          "You start new conversations with approved templates, not free text, outside the 24-hour window.",
          "There is a monthly cost.",
        ],
        body: [
          "For most growing teams the trade is worth it, but if one person comfortably handles every chat, the app is fine.",
        ],
      },
      {
        heading: "Can one number stay on the app and the API? (Coexistence)",
        body: [
          "Yes, in some cases. Meta lets a number that is already on the WhatsApp Business app connect to the API and stay on the app too. It is often called **Coexistence**. It works only through a Meta partner whose signup supports it, so ask before your number is moved. These points are from Meta's [onboarding guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users), checked in December 2026.",
        ],
        bullets: [
          "You need WhatsApp Business app version 2.24.17 or higher.",
          "One-to-one chats show in both places, and up to 6 months of chat history can be copied across.",
          "Group chats are not copied to the API side.",
          "Broadcast lists on the app are switched off, and old lists become read-only.",
          "Disappearing messages, view once and live location are turned off in one-to-one chats.",
          "Linked devices are logged out and can be linked again, except WhatsApp for Windows and WearOS.",
          "Messages you send from the app stay free. Messages sent through the API follow [Meta's API rates](/guides/whatsapp-business-api-pricing-india).",
        ],
      },
      {
        heading: "Five signs it's time",
        bullets: [
          "Customers say nobody replied.",
          "Two staff members reply to the same customer.",
          "You need to message more people than your broadcast lists reach.",
          "Leads leave when an employee leaves.",
          "You want a chatbot to answer at night.",
        ],
        body: ["If this is you, start with our [WhatsApp Business API setup](/whatsapp-business-api) or the [team inbox](/whatsapp-team-inbox)."],
      },
    ],
    faqs: [
      {
        question: "Can I use the WhatsApp Business app and API on the same number?",
        answer:
          "Not with a standard API setup: the number leaves the app and the team uses it through software like ChatBox. Meta also has a Coexistence option that keeps a WhatsApp Business app number on both, with some app features switched off. It depends on the partner who connects you, so ask first.",
      },
      {
        question: "Is the WhatsApp Business API better than the app?",
        answer:
          "For teams and scale, yes: shared inbox, chatbots, campaigns and reports. For a single owner with a small customer list, the free app is enough.",
      },
    ],
    related: ["/whatsapp-business-api", "/whatsapp-team-inbox", "/guides/whatsapp-business-api-pricing-india"],
    waText: "Hi TechWale! Should I move from the WhatsApp Business app to the API?",
    published: "2026-12-05",
    readMinutes: 4,
  },
  {
    path: "/guides/how-to-choose-a-whatsapp-crm",
    h1: "How to choose a WhatsApp CRM:",
    accent: "a 12-point checklist",
    sub: "The questions to ask any WhatsApp CRM provider before you sign, from a team that builds and runs one.",
    answer:
      "Choose a WhatsApp CRM that runs on Meta's official WhatsApp Business API, lets you export your data, passes Meta's charges at cost, prices fairly for your team size, supports Hindi or Hinglish if your customers use it, bills in INR with GST, and helps with verification and template approval. Then test it with your real team for a week.",
    sections: [
      {
        heading: "The checklist",
        steps: [
          { title: "Official API only", body: "Ask how the number connects. Anything that automates WhatsApp Web or the phone app risks a ban." },
          { title: "Your data, exportable", body: "Contacts, chats and tags should export whenever you want, without a support ticket." },
          { title: "Meta charges at cost", body: "Ask in writing whether they add a markup on Meta's per-message rates." },
          { title: "Pricing that fits your team", body: "Check how the price moves as you add agents, channels and contacts." },
          { title: "Shared inbox basics", body: "Assignment, private notes, tags, and a view of who is handling what." },
          { title: "Automation you'll use", body: "A menu chatbot at least; AI replies if your volume is high." },
          { title: "Campaigns with segments", body: "Approved templates, segments by tag, scheduled and drip sends." },
          { title: "Your languages", body: "If customers write in Hindi or Hinglish, the bot should understand it." },
          { title: "Connects to what you have", body: "APIs or webhooks for your CRM, store or billing software." },
          { title: "Indian billing and support", body: "INR pricing, GST invoices and support in your working hours." },
          { title: "Setup help", body: "Business verification, display name and template approval are where teams get stuck." },
          { title: "A real trial", body: "Run your actual team on it for a week before you commit for a year." },
        ],
      },
      {
        heading: "Questions to ask on the demo call",
        bullets: [
          "What happens to my data if I stop paying?",
          "Who do I call when a template is rejected?",
          "What will I pay in month one, including Meta charges and GST?",
          "Can you show me an account like mine, same industry and team size?",
        ],
      },
      {
        heading: "How TechWale answers these",
        body: [
          "[ChatBox](/services/chatbox) runs on Meta's official Cloud API, passes Meta charges at 0% markup, prices by team size from ₹1,199 a month on yearly billing with no setup fee, and comes with setup by an engineer. [Business CRM](/services/crm-erp) adds GST billing when you need it, and [Vani AI](/services/ai-customer-bot) answers in Hindi and Hinglish. See the [WhatsApp CRM overview](/whatsapp-crm).",
        ],
      },
    ],
    faqs: [
      {
        question: "What features should a WhatsApp CRM have?",
        answer:
          "Official API connection, a shared inbox with assignment and notes, contact tags and segments, chatbot, template campaigns, reports, data export, and integrations with your other software.",
      },
      {
        question: "How much does a WhatsApp CRM cost in India?",
        answer:
          "Software plans usually range from about a thousand to several thousand rupees a month depending on team size and features, plus Meta's per-message charges. TechWale ChatBox starts at ₹1,199 a month on yearly billing.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-team-inbox", "/guides/zoho-crm-whatsapp-integration", "/guides/whatsapp-business-app-vs-api"],
    waText: "Hi TechWale! I'm choosing a WhatsApp CRM and have a few questions.",
    published: "2026-12-05",
    readMinutes: 5,
  },
  {
    path: "/guides/zoho-crm-whatsapp-integration",
    h1: "Zoho CRM WhatsApp integration:",
    accent: "three ways to do it",
    sub: "If your sales team lives in Zoho CRM but your customers live on WhatsApp, here are the options and who each one suits.",
    answer:
      "You can connect WhatsApp to Zoho CRM in three ways: Zoho's own WhatsApp business messaging channel, set up by a Zoho admin; a WhatsApp provider's extension from the Zoho Marketplace; or a separate WhatsApp team inbox that syncs contacts and chats to Zoho through APIs and webhooks. All three need a number on the official WhatsApp Business API.",
    sections: [
      {
        heading: "Before you start",
        bullets: [
          "Your number must be on the [WhatsApp Business API](/whatsapp-business-api). The regular WhatsApp Business app can't connect to a CRM.",
          "You need admin access in Zoho CRM.",
          "Decide where your team will actually reply: inside Zoho, or in a dedicated WhatsApp inbox.",
        ],
      },
      {
        heading: "Option 1: Zoho's built-in WhatsApp channel",
        body: [
          "Zoho CRM has a WhatsApp business messaging channel that an administrator connects from Setup, under Channels. Messages appear against leads and contacts inside Zoho.",
          "**Suits:** teams that do everything in Zoho and send a moderate number of messages. Check Zoho's help pages for which editions include it.",
        ],
      },
      {
        heading: "Option 2: A Marketplace extension",
        body: [
          "Several WhatsApp providers publish Zoho CRM extensions that add a Send WhatsApp button, templates and chat history to records.",
          "**Suits:** teams that want WhatsApp inside Zoho records with a provider's extra features.",
        ],
      },
      {
        heading: "Option 3: A WhatsApp inbox synced to Zoho",
        body: [
          "Agents reply in a purpose-built WhatsApp [team inbox](/whatsapp-team-inbox) with chatbot, campaigns and assignment, while new contacts, tags and key events sync to Zoho CRM through APIs and webhooks.",
          "**Suits:** businesses with high chat volume, where front-line agents don't need Zoho licences but managers want the pipeline in Zoho. [ChatBox](/services/chatbox) provides APIs and webhooks, and our engineers build the sync to your Zoho fields.",
        ],
      },
      {
        heading: "Or skip the integration",
        body: [
          "If you use Zoho mainly for leads and follow-ups, a WhatsApp-first CRM may be simpler: [Business CRM](/services/crm-erp) handles lead assignment, reminders, orders and GST billing, with WhatsApp built in. Compare the approach on our [WhatsApp CRM page](/whatsapp-crm).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I integrate the WhatsApp Business app with Zoho CRM?",
        answer: "No. CRM integrations need a number on the WhatsApp Business API, not the WhatsApp Business app.",
      },
      {
        question: "Can WhatsApp messages create leads in Zoho CRM automatically?",
        answer:
          "Yes. Most integrations match the sender's number against Leads and Contacts and create a new lead if there is no match.",
      },
      {
        question: "Does TechWale integrate with Zoho CRM?",
        answer:
          "ChatBox has APIs and webhooks, and our engineers build the sync between ChatBox and your Zoho CRM fields as a custom integration.",
      },
    ],
    related: ["/whatsapp-crm", "/guides/how-to-choose-a-whatsapp-crm", "/whatsapp-business-api"],
    waText: "Hi TechWale! I use Zoho CRM and want to connect WhatsApp to it.",
    published: "2026-12-05",
    readMinutes: 5,
  },
  {
    path: "/guides/whatsapp-message-templates",
    h1: "WhatsApp message templates",
    accent: "that get approved",
    sub: "Ready examples for Indian businesses, plus the rules that decide whether Meta approves a template and which price category it lands in.",
    answer:
      "A WhatsApp message template is a pre-approved message you use to start a conversation on the WhatsApp Business API. Meta reviews each template and puts it in a category: marketing, utility or authentication, which also sets its price. Clear, specific templates with correct variables and no promotional content in utility messages get approved fastest.",
    sections: [
      {
        heading: "Why templates exist",
        body: [
          "Outside the 24-hour window after a customer's last message, businesses can only message them with a template. It keeps spam off WhatsApp. Inside the window, you can reply with any text.",
        ],
      },
      {
        heading: "Utility examples",
        bullets: [
          "**Order confirmation:** Hi {{1}}, your order {{2}} for {{3}} is confirmed. We'll message you when it ships.",
          "**COD confirmation:** Hi {{1}}, please confirm your cash-on-delivery order {{2}} of ₹{{3}}. Reply YES to confirm or NO to cancel.",
          "**Appointment reminder:** Hi {{1}}, a reminder of your appointment at {{2}} on {{3}} at {{4}}. Reply 1 to confirm or 2 to reschedule.",
          "**Fee reminder:** Dear parent, the fee of ₹{{1}} for {{2}} is due on {{3}}. Ignore if already paid.",
        ],
      },
      {
        heading: "Marketing examples",
        bullets: [
          "**Festive offer:** Hi {{1}}, our Diwali sale is live: {{2}} off on {{3}} till {{4}}. Tap below to shop.",
          "**Back in stock:** Good news {{1}}, {{2}} is back in stock in your size. It sold out fast last time.",
          "**Property launch:** Hi {{1}}, {{2}} launches in {{3}} with 2 and 3 BHK homes from ₹{{4}}. Book a site visit below.",
        ],
      },
      {
        heading: "Why templates get rejected",
        bullets: [
          "Variables with no sample values, or two variables next to each other.",
          "A template that is only variables, with no fixed text.",
          "Threatening or misleading language, like fake urgency or prizes.",
          "Asking for sensitive data such as full card numbers.",
          "Spelling mistakes and broken formatting.",
        ],
      },
      {
        heading: "Watch the category",
        body: [
          "If a utility template contains anything promotional, such as a coupon or \"check out our new range\", Meta can recategorise it as marketing, which costs about seven times more in India. See the rates in our [pricing guide](/guides/whatsapp-business-api-pricing-india).",
          "We write and submit your first templates as part of every [ChatBox](/services/chatbox) setup.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does WhatsApp template approval take?",
        answer: "Many templates are reviewed within minutes to a few hours. Some take up to a day or two.",
      },
      {
        question: "Can I use Hindi in WhatsApp templates?",
        answer: "Yes. Templates can be submitted in Hindi and other languages, each as its own language version.",
      },
      {
        question: "What is the difference between utility and marketing templates?",
        answer:
          "Utility templates relate to a transaction or account the customer already has, like order updates or reminders. Marketing templates promote products or offers. Utility costs much less.",
      },
    ],
    related: ["/whatsapp-broadcast", "/guides/whatsapp-business-api-pricing-india", "/guides/whatsapp-business-number-banned"],
    waText: "Hi TechWale! I need help writing WhatsApp templates that get approved.",
    published: "2026-12-05",
    readMinutes: 5,
  },
  {
    path: "/guides/whatsapp-business-number-banned",
    h1: "WhatsApp business number banned?",
    accent: "why it happens, how to avoid it",
    sub: "Most bans come from the same few mistakes. Here is how WhatsApp decides, and how to keep your business number healthy.",
    answer:
      "WhatsApp bans or restricts business numbers mainly for using unofficial bulk-sending tools, messaging people who didn't opt in, and getting blocked or reported by many recipients. On the official WhatsApp Business API, a quality rating and messaging limits warn you before a ban. Send only to opted-in customers, use approved templates and grow volume gradually.",
    sections: [
      {
        heading: "The usual causes",
        bullets: [
          "**Unofficial bulk senders** that automate WhatsApp Web or the phone app. These break WhatsApp's terms and are the top reason numbers get banned.",
          "**No opt-in.** Messaging bought lists or people who never asked to hear from you.",
          "**Blocks and reports.** Every block tells WhatsApp the message was unwanted.",
          "**Sudden volume.** A new number messaging thousands of strangers on day one.",
        ],
      },
      {
        heading: "How the official API warns you first",
        body: [
          "On the [WhatsApp Business API](/whatsapp-business-api), each number has a **quality rating** based on how customers react to your messages, and your business has a **messaging limit**: how many unique customers you can send templates to in a moving 24 hours, shared by all your numbers.",
          "High-quality sending raises the limit automatically, from 250 up to unlimited. Low quality stops it from rising, and numbers that keep getting blocked and reported can still be restricted. That feedback loop is what the app and grey-market tools don't give you. Details in our guide to [messaging limits and quality rating](/guides/whatsapp-messaging-limits).",
        ],
      },
      {
        heading: "A checklist that keeps numbers safe",
        bullets: [
          "Collect opt-in clearly: website checkbox, a reply YES, or a customer messaging you first.",
          "Personalise every campaign with the customer's name and a relevant product.",
          "Make opting out easy and honour it.",
          "Send marketing to engaged segments, not everyone at once.",
          "Keep utility messages purely informational.",
          "Reply quickly to customers who answer a campaign.",
        ],
        body: ["Campaign guidance in more detail: [WhatsApp broadcast campaigns](/whatsapp-broadcast)."],
      },
      {
        heading: "If your number is already banned",
        body: [
          "On the WhatsApp app, use the in-app review request and explain the business use honestly. Then move to the official API before you message at scale again. On the API, check the number's status and quality in WhatsApp Manager, fix the cause and appeal through Meta's business support.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I send bulk WhatsApp messages without getting banned?",
        answer:
          "Yes, through the official WhatsApp Business API with approved templates to customers who opted in, increasing volume step by step.",
      },
      {
        question: "What is the WhatsApp quality rating?",
        answer:
          "A rating Meta gives each API number based on recent customer feedback such as blocks and reports. Only high-quality sending lets your messaging limit grow, so a low rating keeps you stuck at your current limit.",
      },
    ],
    related: ["/whatsapp-broadcast", "/whatsapp-business-api", "/guides/whatsapp-message-templates"],
    waText: "Hi TechWale! I want to move to the official WhatsApp API safely.",
    published: "2026-12-05",
    readMinutes: 5,
  },
  {
    path: "/guides/click-to-whatsapp-ads",
    h1: "Click-to-WhatsApp ads:",
    accent: "a setup guide for Indian businesses",
    sub: "How to run Facebook and Instagram ads that open a WhatsApp chat, what Meta does not charge for afterwards, and how to answer every ad lead before it goes cold.",
    answer:
      "Click-to-WhatsApp ads are Facebook and Instagram ads that open a WhatsApp chat with your business instead of a website. You create them in Meta Ads Manager by choosing Messaging Apps, then WhatsApp, as the conversion location. When you reply to a customer who came from one of these ads on the WhatsApp phone app, Meta opens a free entry point window of up to 7 days in which your messages are not charged.",
    sections: [
      {
        heading: "What a Click-to-WhatsApp ad is",
        body: [
          "A normal ad sends people to a website or a lead form. A Click-to-WhatsApp ad has a button that opens WhatsApp with a chat to your business number already started. The customer types or sends the first message, and the conversation continues on WhatsApp like any other chat.",
          "Meta says these ads can run across Facebook and Instagram placements, including News Feed, Stories and Marketplace. For Indian buyers who would rather ask a question on WhatsApp than fill a form, that one tap removes most of the friction between seeing an ad and talking to you.",
        ],
      },
      {
        heading: "Who they work best for",
        bullets: [
          "**Businesses that close sales in conversation:** real estate, education and coaching, travel packages, clinics, car and two-wheeler dealers, and B2B suppliers whose customers always ask a few questions before buying.",
          "**D2C brands with questions before purchase:** sizing, delivery time, cash on delivery, offers.",
          "**Local service businesses:** salons, repair services and interior designers who book appointments over chat.",
        ],
        body: [
          "If your product sells with no questions asked, a website or catalogue ad may convert better. If your customers usually call or message before they buy, a Click-to-WhatsApp ad meets them where they already are. Industry examples: [real estate](/industries/real-estate), [education](/industries/education) and [travel](/industries/travel).",
        ],
      },
      {
        heading: "What you need before you start",
        bullets: [
          "A WhatsApp business number that your team can answer from. For more than one or two people, that means the [WhatsApp Business API](/whatsapp-business-api) with a shared inbox, so ad leads don't all land on one phone.",
          "A Facebook Page for your business and access to Meta Ads Manager.",
          "A way to reply within minutes during business hours, and an automatic reply for the hours you are closed.",
          "A clear offer: one product, one price range, one reason to message now.",
        ],
      },
      {
        heading: "How to set one up in Meta Ads Manager",
        steps: [
          { title: "Create a campaign", body: "In Ads Manager, click Create and choose a campaign objective that matches your goal, such as leads or sales." },
          { title: "Pick WhatsApp as the conversion location", body: "At ad set level, under Conversion, choose Messaging Apps and then WhatsApp, and connect the business number the chats should go to." },
          { title: "Set budget and schedule", body: "Meta suggests running the ad for at least seven days so delivery can settle. Start with a daily budget you can sustain for that week." },
          { title: "Choose your audience", body: "Target by location, age and interests. For a local business, keep the radius to the area you actually serve." },
          { title: "Write the ad and the first message", body: "Add your image or video and ad text, then customise the responses Meta lets you set for the chat. Keep them specific to the ad, for example \"Hi, I want the price list for 2 BHK flats\", so your team knows exactly what the customer wants." },
          { title: "Publish and watch the inbox", body: "Once the ad is live, the real work moves to WhatsApp. Check how quickly chats get a first reply, not only how many arrive." },
        ],
        body: [
          "Menu names in Ads Manager change from time to time. Meta's own help article, \"How to create ads that click to WhatsApp in Ads Manager\", has the current steps.",
        ],
      },
      {
        heading: "The free entry point window",
        body: [
          "This is the part most businesses miss. According to Meta's [WhatsApp pricing documentation](https://developers.facebook.com/docs/whatsapp/pricing) (checked December 2026), when a customer messages you from a Click-to-WhatsApp ad and you reply within the 24-hour customer service window, Meta opens a **free entry point window** that can stay open for **up to 7 days** from your reply.",
          "Inside that window, marketing, utility, authentication and service messages to that customer are not charged. Two conditions matter: the customer must have messaged from the WhatsApp app on Android or iPhone (chats started from WhatsApp Web or desktop don't qualify), and you must reply inside the 24-hour window for it to open.",
          "In practice, that gives you a week to send the brochure, follow up after a site visit or share an offer without paying Meta per message. After it closes, normal per-message rates apply. See current rupee rates in our [WhatsApp Business API pricing guide](/guides/whatsapp-business-api-pricing-india).",
        ],
      },
      {
        heading: "Answer every ad lead fast",
        body: [
          "You pay for the click whether or not anyone replies. A chat that waits two hours for an answer is often a customer who has already messaged someone else. The setup on your side matters as much as the ad.",
        ],
        bullets: [
          "**Shared inbox:** every salesperson sees new chats and picks them up, instead of leads sitting on one phone. See [WhatsApp team inbox](/whatsapp-team-inbox).",
          "**Instant first reply:** a [chatbot or auto-reply](/whatsapp-chatbot) greets the customer, asks one or two qualifying questions and shares the basics while a person gets ready.",
          "**Assignment and notes:** route chats to the right person and keep private notes, so a lead isn't asked the same question twice.",
          "**Follow-ups:** tag ad leads and send approved follow-up templates to the ones who went quiet.",
        ],
      },
      {
        heading: "How TechWale helps",
        body: [
          "[ChatBox](/services/chatbox) gives your team the official WhatsApp Business API with a shared inbox, chatbot and auto-replies, product catalogue in chat, and broadcast and drip campaigns, with Meta charges passed at official rates with 0% markup and no setup fee. Lead and appointment management is on the Pro plan.",
          "If your ads bring in more questions than your team can answer, [Vani AI](/services/ai-customer-bot) replies from your catalogue and offers in Hindi, Hinglish or English, day and night, and hands hot leads to your team.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        bullets: [
          "Running ads to a number nobody watches after 7 pm.",
          "A vague ad (\"Contact us for best deals\") that brings chats with no clear intent.",
          "Replying after the 24-hour window, which loses both the lead and the free entry point window.",
          "Adding ad leads to marketing broadcasts with no opt-in. Ask before you add them to regular campaigns; it protects your [number's quality rating](/guides/whatsapp-business-number-banned).",
        ],
      },
    ],
    faqs: [
      {
        question: "Are Click-to-WhatsApp ad conversations free?",
        answer:
          "You pay Meta for the ad itself. The WhatsApp messages can be free: if the customer messages from the WhatsApp mobile app and you reply within 24 hours, Meta opens a free entry point window of up to 7 days in which your messages to that customer are not charged.",
      },
      {
        question: "Where do Click-to-WhatsApp ads appear?",
        answer: "On Facebook and Instagram, including News Feed, Stories and Marketplace placements, according to Meta.",
      },
      {
        question: "Do I need the WhatsApp Business API to run Click-to-WhatsApp ads?",
        answer:
          "Not to run the ad, but the API makes the leads manageable. With the API, your whole team answers from one number in a shared inbox, a chatbot replies instantly, and follow-up templates go out on schedule.",
      },
      {
        question: "How long should I run a Click-to-WhatsApp ad?",
        answer: "Meta recommends running an ad for at least seven days for best results, so its delivery system has time to learn who responds.",
      },
    ],
    related: ["/whatsapp-business-api", "/whatsapp-team-inbox", "/guides/whatsapp-business-api-pricing-india", "/whatsapp-chatbot", "/industries/real-estate"],
    waText: "Hi TechWale! I want to run Click-to-WhatsApp ads and answer the leads properly.",
    published: "2026-12-05",
    readMinutes: 6,
  },
  {
    path: "/guides/meta-business-verification-india",
    h1: "Meta business verification in India:",
    accent: "documents you need",
    sub: "Which documents Meta accepts, what they must show, how long a decision takes and why applications get rejected, checked on Meta's own help pages in December 2026.",
    answer:
      "Meta business verification proves your business is a registered legal entity. You upload an official document that shows your legal business name and address or phone number: a certificate of incorporation, a business registration or licence, a government-issued tax document or a business bank statement. Meta says a decision can take up to 14 working days.",
    sections: [
      {
        heading: "What business verification is, and why the API needs it",
        body: [
          "Meta asks some businesses to verify before they can use certain advertising, developer and billing features. Verification confirms that your business is a legal entity registered with the local authorities and that you are allowed to act for it. For the [WhatsApp Business API](/whatsapp-business-api), it is one of the first steps on the Meta side, along with your display name and your first templates.",
          "It is not the same thing as the badge. Meta's help centre says verifying your business in Meta Business Suite is different from Meta Verified for businesses and does not give you a verified badge. For that, see our [WhatsApp green tick guide](/whatsapp-green-tick).",
        ],
      },
      {
        heading: "Documents Meta accepts",
        body: [
          "According to Meta's [list of official documents](https://www.facebook.com/business/help/159334372093366) (checked December 2026), the documents must prove the legal name of your business and its official postal address or phone number. The supported types are:",
        ],
        bullets: [
          "**Certificate or articles of incorporation.**",
          "**Business registration or licence document.**",
          "**Government-issued business tax document,** such as a tax certificate. Self-filed tax documents are not accepted.",
          "**Business bank statement.**",
          "**Utility bill,** only to prove your address or phone number. The legal business name must be on it, and a utility bill cannot prove your legal name.",
        ],
      },
      {
        heading: "What this usually means for an Indian business",
        body: [
          "Meta does not publish a separate India list, so the reviewer decides whether your document fits one of the types above. In practice, Indian businesses usually look at these:",
        ],
        bullets: [
          "**Company or LLP:** the certificate of incorporation.",
          "**Shop, trader or proprietor:** a GST registration certificate, or a shop and establishment or Udyam registration, whichever carries your business name and address.",
          "**Address or phone proof:** a recent business bank statement or utility bill in the business's name.",
        ],
      },
      {
        heading: "Rules that decide approval",
        bullets: [
          "The name and address you type in must **exactly match** the details on your document.",
          "Documents must not be expired and must be issued by the relevant authority.",
          "Cover any personal details the document does not need to verify the business, such as a personal ID number.",
          "Documents must be in a language Meta supports. Hindi and English are on the list; for other languages use an English translation with an official translating-agency stamp.",
          "Your website must load and use HTTPS, because Meta may ask you to confirm you own it.",
          "If you edit your business details later, you have to complete verification again.",
        ],
      },
      {
        heading: "How verification works, step by step",
        steps: [
          { title: "Check you have full control", body: "Only someone with full control of the business portfolio can start verification in Meta Business Suite." },
          { title: "Start verification in Security Centre", body: "Open Security Centre in Meta Business Suite and choose Start verification." },
          { title: "Enter your business details", body: "Add the legal business name, address, phone number and website exactly as they appear on your legal documents." },
          { title: "Confirm or upload documents", body: "Meta may find a matching record. If not, choose that your business isn't listed and upload an official document." },
          { title: "Confirm your connection", body: "Choose how to prove you represent the business: email, phone, text message, WhatsApp message or domain verification." },
        ],
        body: [
          "Meta says a decision may take up to 14 working days, and you get a notification when the review is done.",
        ],
      },
      {
        heading: "Common reasons for rejection",
        bullets: [
          "Business name or address on the form differs from the document, even slightly (for example, a trade name versus the registered name).",
          "A document that is expired, self-filed or unreadable.",
          "Using a utility bill to prove the legal name.",
          "A website that does not load or has no HTTPS.",
          "Details copied from a different entity, such as the owner's personal name instead of the company's.",
        ],
        body: [
          "If you are rejected, fix the mismatch and resubmit. Meta's help centre has a troubleshooting article for verification that fails. Do not submit the same documents again without changing anything.",
        ],
      },
      {
        heading: "How TechWale helps",
        body: [
          "With [ChatBox](/services/chatbox), we prepare your Meta business verification, display name approval and first templates, and connect your number. Our usual timeline is 24 to 48 hours once your documents are ready, though Meta's own review time is outside our control. Keep your registration document and a matching address proof ready, and the rest is quick.",
          "After verification, protect your number by following the rules in our guide on [why WhatsApp blocks business numbers](/guides/whatsapp-business-number-banned).",
        ],
      },
    ],
    faqs: [
      {
        question: "Which documents are accepted for Meta business verification in India?",
        answer:
          "Meta accepts a certificate of incorporation, a business registration or licence, a government-issued business tax document, a business bank statement, or a utility bill for address and phone only. The document must show your legal business name and not be expired.",
      },
      {
        question: "Is a GST certificate enough for Meta business verification?",
        answer:
          "A GST registration certificate is a government-issued business tax document, which is one of the accepted types, as long as the name and address match what you entered. Meta's reviewer makes the final decision.",
      },
      {
        question: "How long does Meta business verification take?",
        answer: "Meta says a decision may take up to 14 working days. You are notified when the review is complete.",
      },
      {
        question: "Does business verification give me the green or blue tick?",
        answer:
          "No. Meta says business verification is different from Meta Verified for businesses and does not give you a verified badge. It is a separate step.",
      },
      {
        question: "Can I use a utility bill to verify my business?",
        answer: "Only to prove your business address or phone number. The legal business name must appear on it, and it cannot prove your legal name by itself.",
      },
    ],
    related: ["/whatsapp-business-api", "/whatsapp-green-tick", "/guides/whatsapp-business-app-vs-api", "/guides/whatsapp-business-number-banned", "/guides/whatsapp-message-templates"],
    waText: "Hi TechWale! I want help with Meta business verification for the WhatsApp Business API.",
    published: "2026-12-09",
    readMinutes: 6,
  },
  {
    path: "/guides/move-whatsapp-number-to-api",
    h1: "Move your WhatsApp number",
    accent: "to the Business API",
    sub: "Two ways to bring a number you already use on WhatsApp to the official API: start fresh, or keep the app running alongside it. What you keep, what you lose and the exact steps.",
    answer:
      "You can move a number that is on the WhatsApp or WhatsApp Business app to the WhatsApp Business API in two ways. Delete the WhatsApp account on the phone and register the number on the API, which loses the app's chat history. Or, for a WhatsApp Business app number, use Meta's Coexistence onboarding through a partner, which keeps the app working and can sync the last 6 months of chats.",
    sections: [
      {
        heading: "Option 1: a clean move (delete from the app)",
        body: [
          "This is the standard route. The number leaves the phone app completely and lives only on the API, where your team uses it through software like [ChatBox](/services/chatbox).",
        ],
        steps: [
          { title: "Back up your chats", body: "Meta warns that your existing messaging history will be lost. Export the chats you need from the app first." },
          { title: "Delete the WhatsApp account", body: "In the app, go to Settings > Account > Delete my account. Meta says the number can take up to 3 minutes to become available." },
          { title: "Register the number on the API", body: "Your provider adds the number to your WhatsApp Business Account and verifies it with a code sent by SMS or call." },
          { title: "Set the display name and profile", body: "Submit the display name for approval and add your logo, description, address and website." },
        ],
      },
      {
        heading: "Option 2: Coexistence (keep the WhatsApp Business app)",
        body: [
          "Meta lets a number that is already on the **WhatsApp Business app** connect to the API and keep working on the app. Messages sent and received are mirrored between the two. Meta calls this onboarding WhatsApp Business app users; most people call it Coexistence.",
        ],
        bullets: [
          "Chats from the last 6 months and your WhatsApp contacts can be synced to the API side, if you approve sharing. Group chats are not synced.",
          "The app must be WhatsApp Business version 2.24.17 or higher.",
          "It only works through a Meta partner whose signup flow supports it.",
          "Some app features change: disappearing messages, view-once messages and live location are turned off for one-to-one chats, and broadcast lists become read-only.",
          "Messages you send from the app stay free; messages sent through the API follow Meta's API pricing.",
          "Linked devices are unlinked when you connect, and you link them again afterwards.",
        ],
      },
      {
        heading: "Which one should you choose?",
        bullets: [
          "**Clean move** if several people will reply from the number, you want every chat in one shared inbox and nobody needs the phone app.",
          "**Coexistence** if the owner still wants to chat from the phone, or the number has years of customer history you don't want to lose.",
          "**A new number** if you'd rather keep your current number personal and start the business line fresh. Many businesses do this.",
        ],
      },
      {
        heading: "Before you start",
        bullets: [
          "Finish [Meta business verification](/guides/meta-business-verification-india) or have your documents ready.",
          "Decide your display name. It should match your brand and website.",
          "Tell regular customers the number is moving, especially if you choose a clean move.",
          "Read the [app vs API guide](/guides/whatsapp-business-app-vs-api) if you're unsure you need the API at all.",
        ],
        body: [
          "TechWale handles the move as part of the [WhatsApp Business API setup](/whatsapp-business-api). Tell us which option you want and we'll confirm it fits your number before anything is changed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I move my existing WhatsApp number to the Business API?",
        answer:
          "Yes. Either delete the WhatsApp account on the phone and register the number on the API, or, for a WhatsApp Business app number, connect it through a partner that supports Meta's Coexistence onboarding so it works on both.",
      },
      {
        question: "Will I lose my WhatsApp chats when moving to the API?",
        answer:
          "With a clean move, yes: Meta warns the app's messaging history is lost, so back it up first. With Coexistence, chats from the last 6 months can be synced and the app keeps its history.",
      },
      {
        question: "Can I use the WhatsApp Business app and API on the same number?",
        answer:
          "Yes, through Meta's Coexistence onboarding, if your partner supports it and the app is version 2.24.17 or later. Some app features, such as broadcast lists and disappearing messages, are limited after connecting.",
      },
      {
        question: "How long does moving a number take?",
        answer:
          "Deleting the account frees the number within about 3 minutes, according to Meta. Registration and the display name usually follow the same day; business verification can take longer.",
      },
    ],
    related: ["/whatsapp-business-api", "/guides/whatsapp-business-app-vs-api", "/guides/meta-business-verification-india", "/whatsapp-team-inbox"],
    waText: "Hi TechWale! I want to move my existing WhatsApp number to the Business API.",
    published: "2026-12-10",
    readMinutes: 5,
  },
  {
    path: "/guides/whatsapp-messaging-limits",
    h1: "WhatsApp messaging limits",
    accent: "and quality rating, explained",
    sub: "How many customers your business can message in a day on the WhatsApp Business API, how the limit grows from 250 to unlimited, and what quality rating has to do with it.",
    answer:
      "On the WhatsApp Business API, the messaging limit is the number of unique customers your business can send template messages to in a moving 24 hours, shared by all your numbers. A new business starts at 250, reaches 2,000 after Meta business verification, and then rises automatically to 10,000, 100,000 and unlimited when you send high-quality messages and use at least half your limit.",
    sections: [
      {
        heading: "What the limit counts",
        body: [
          "Meta counts **unique customers you message outside a customer service window** in a moving 24-hour period. Replies to a customer who messaged you in the last 24 hours don't count, and neither does sending several messages to the same person.",
          "Since 7 October 2025 the limit belongs to your **business portfolio**, not to each phone number. If you have three numbers, they share one limit.",
        ],
      },
      {
        heading: "The tiers",
        bullets: [
          "**250** unique customers a day for a new business.",
          "**2,000** once you verify your business with Meta, or after sending 2,000 messages outside service windows to unique customers in 30 days with high-quality templates.",
          "**10,000**, then **100,000**, then **unlimited**, by automatic scaling.",
        ],
        body: [
          "Automatic scaling happens when you send high-quality messages across all your numbers and templates and have used at least half of your current limit in the last 7 days. Meta says the next level arrives within 6 hours.",
        ],
      },
      {
        heading: "What quality rating means",
        body: [
          "Each number has a quality rating based on how customers react to your messages recently: blocks, reports and the reasons people give. Only **high** quality lets your limit keep growing.",
          "Meta removed the old flagged state in October 2025, so a quality drop no longer cuts your limit by itself. It does stop you from growing, and numbers that keep getting blocked and reported can still be restricted. See [why business numbers get banned](/guides/whatsapp-business-number-banned).",
        ],
      },
      {
        heading: "How to grow your limit faster",
        steps: [
          { title: "Verify your business", body: "It's the fastest way from 250 to 2,000. See our [Meta business verification guide](/guides/meta-business-verification-india)." },
          { title: "Send to people who opted in", body: "Customers who asked to hear from you rarely block. Bought lists are the fastest way to low quality." },
          { title: "Use your limit steadily", body: "Scaling needs you to use at least half your current limit over 7 days, so send regularly rather than one huge blast." },
          { title: "Write templates people want", body: "Personal, specific and useful. See [template examples that get approved](/guides/whatsapp-message-templates)." },
        ],
      },
      {
        heading: "Planning a big campaign",
        body: [
          "If you need to reach 20,000 customers for a festive sale and your limit is 2,000, split the send across days or segments, and start warming up a few weeks earlier. Every [ChatBox](/services/chatbox) campaign shows delivery and read reports, so you can see quality before you scale. Costs per message are in our [pricing guide](/guides/whatsapp-business-api-pricing-india).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the WhatsApp Business API messaging limit?",
        answer:
          "The maximum number of unique customers your business can send messages to outside a customer service window in a moving 24-hour period. It is set for your whole business portfolio and shared by all your numbers.",
      },
      {
        question: "How do I increase my WhatsApp messaging limit from 250?",
        answer:
          "Complete Meta business verification, which takes you to 2,000. After that the limit rises automatically to 10,000, 100,000 and unlimited when your messages are high quality and you use at least half your limit over 7 days.",
      },
      {
        question: "Does a low quality rating reduce my messaging limit?",
        answer:
          "Not by itself since October 2025, when Meta removed the flagged state. But only high-quality sending lets the limit grow, and numbers with many blocks and reports can still be restricted.",
      },
      {
        question: "Do replies to customers count towards the limit?",
        answer: "No. The limit counts unique customers you message outside an open customer service window.",
      },
    ],
    related: ["/whatsapp-broadcast", "/guides/whatsapp-business-number-banned", "/guides/meta-business-verification-india", "/guides/whatsapp-message-templates"],
    waText: "Hi TechWale! I want help growing my WhatsApp messaging limit safely.",
    published: "2026-12-10",
    readMinutes: 5,
  },
  {
    path: "/guides/whatsapp-cod-order-confirmation",
    h1: "COD order confirmation on WhatsApp:",
    accent: "fewer fake orders, fewer returns",
    sub: "How Indian D2C brands confirm cash-on-delivery orders on WhatsApp before shipping, with a template that gets approved and a simple flow for no-replies.",
    answer:
      "COD order confirmation on WhatsApp sends the customer an approved utility template right after they order, asking them to confirm or cancel with one tap. Orders confirmed on WhatsApp ship; cancelled ones never leave the warehouse; unanswered ones get a reminder or a call. In India a utility message costs ₹0.1150 plus GST, far less than a failed delivery.",
    sections: [
      {
        heading: "Why COD orders need confirming",
        body: [
          "Cash on delivery is still how many Indian shoppers prefer to pay, especially for a brand they haven't bought from before. It also attracts impulse orders, fake addresses and people who are not home. Every one of those that ships comes back as a return-to-origin (RTO): two shipping fees and stock stuck in transit.",
          "A WhatsApp confirmation filters those out before you pay to ship, and it reaches people on the app they already check.",
        ],
      },
      {
        heading: "The flow",
        steps: [
          { title: "Order placed", body: "Your store sends the order details to your WhatsApp system the moment a COD order comes in." },
          { title: "Confirmation template goes out", body: "A utility template with the order number, items, amount and two buttons: Confirm order and Cancel order." },
          { title: "Customer taps a button", body: "Confirmed orders are tagged for dispatch. Cancelled orders are cancelled, with no shipping cost." },
          { title: "No reply", body: "Send one reminder a few hours later. Still nothing? A quick call from your team, or hold the order by your own policy." },
        ],
      },
      {
        heading: "A template that gets approved",
        bullets: [
          "Hi {{1}}, thanks for your order {{2}} of ₹{{3}} on {{4}}. It will be paid by cash on delivery. Please confirm so we can ship it.",
          "Buttons: **Confirm order** and **Cancel order**.",
        ],
        body: [
          "Keep it purely about the order. Add a discount or a 'shop more' line and Meta can treat it as marketing, which costs about seven times more in India. More examples in our [template guide](/guides/whatsapp-message-templates).",
        ],
      },
      {
        heading: "Ask for prepaid, politely",
        body: [
          "Some brands add a second message after confirmation offering a UPI payment link to pay now. If you do, send it as its own message and keep the confirmation clean. A prepaid order can't turn into an RTO for non-payment.",
        ],
      },
      {
        heading: "How to set it up with TechWale",
        bullets: [
          "**On a WebCraft store:** order updates on WhatsApp are built in. See [WebCraft](/services/storefront).",
          "**On another store:** [ChatBox](/services/chatbox) sends the templates and collects the button replies, and its REST API connects it to your store or order system. Our engineers set up the connection.",
          "Replies land in the shared [team inbox](/whatsapp-team-inbox), so customers who ask \"can I change the address?\" get a person.",
        ],
        body: ["The bigger D2C picture is on our [WhatsApp for D2C brands](/industries/ecommerce-d2c) page."],
      },
    ],
    faqs: [
      {
        question: "How do I confirm COD orders on WhatsApp automatically?",
        answer:
          "Connect your store to a WhatsApp Business API system that sends an approved utility template with Confirm and Cancel buttons when a COD order is placed, then ships only confirmed orders.",
      },
      {
        question: "How much does a WhatsApp COD confirmation message cost?",
        answer:
          "It is a utility message: ₹0.1150 per delivered message plus 18% GST in India, as listed on Meta's rate card in December 2026.",
      },
      {
        question: "What should I do if the customer doesn't reply?",
        answer:
          "Send one reminder a few hours later, then call or hold the order according to your policy. Don't send repeated reminders; it hurts your quality rating.",
      },
      {
        question: "Can I send a payment link to convert COD to prepaid?",
        answer:
          "Yes, as a separate message after the confirmation. Keep the confirmation template itself free of offers so it stays in the utility category.",
      },
    ],
    related: ["/industries/ecommerce-d2c", "/guides/whatsapp-message-templates", "/guides/whatsapp-business-api-pricing-india", "/whatsapp-business-api"],
    waText: "Hi TechWale! I want COD order confirmation on WhatsApp for my store.",
    published: "2026-12-10",
    readMinutes: 5,
  },
];
