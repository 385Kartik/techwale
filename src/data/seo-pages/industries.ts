import type { IndustryContent } from "./types";

export const industries: IndustryContent[] = [
  {
    path: "/industries/real-estate",
    h1: "WhatsApp for real estate:",
    accent: "from ad click to site visit",
    sub: "Property buyers ask on WhatsApp first. Reply in minutes, send the right brochure, book the site visit and see what every broker promised.",
    pains: [
      "Leads from 99acres, MagicBricks, Facebook ads and hoardings land on five different phones.",
      "The buyer asked for a 2 BHK price on Saturday night and nobody replied until Monday.",
      "A broker left and took a hundred warm leads with him.",
      "Someone promised a discount or a possession date you never approved.",
    ],
    plays: [
      { title: "Click-to-WhatsApp ad leads", desc: "Ad enquiries open a chat on your official number. The chatbot asks budget, location and BHK, then assigns a sales executive." },
      { title: "Brochures and floor plans in chat", desc: "Send the project PDF, price sheet, walkthrough video and location pin from saved replies." },
      { title: "Site visit booking", desc: "Book the visit in the chat and send a reminder the day before (appointments on ChatBox Pro)." },
      { title: "Launch broadcasts", desc: "New tower, price revision or festive offer to every opted-in enquiry with one approved template." },
      { title: "Every broker's phone visible", desc: "ChatSy shows every sales executive's WhatsApp chats and calls on one screen, with alerts for words like discount or cash." },
      { title: "Lead to booking amount", desc: "Business CRM tracks the lead, follow-ups, payment schedule and GST invoices." },
    ],
    sections: [
      {
        heading: "Why speed decides real estate leads",
        body: [
          "A buyer who fills a form on a property portal usually enquires with several projects the same day. The first developer to reply with a clear price and a visit slot sets the comparison. A [shared WhatsApp team inbox](/whatsapp-team-inbox) with a chatbot means the first reply goes out in seconds, at any hour, and a person follows up with context.",
        ],
      },
      {
        heading: "A setup that works for builders and channel partners",
        bullets: [
          "One official project number on the [WhatsApp Business API](/whatsapp-business-api) for all ad and portal leads.",
          "Chats assigned by project or location, with notes on budget and family needs.",
          "ChatSy on the company phones your field team uses for follow-up calls and chats.",
          "Business CRM for the pipeline from enquiry to booking, with GST invoicing for brokerage.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best WhatsApp CRM for real estate in India?",
        answer:
          "Look for one that captures Click-to-WhatsApp ad leads, assigns them to sales executives, sends brochures and books site visits from one official number. TechWale combines ChatBox for the inbox, ChatSy for monitoring brokers' company phones and Business CRM for the pipeline.",
      },
      {
        question: "Can I see what my brokers say to buyers on WhatsApp?",
        answer:
          "Yes, for company-owned phones. ChatSy links each phone by QR scan and shows chats and call logs on one dashboard, with keyword alerts. Use it with employee notice and a written policy.",
      },
      {
        question: "Can I send property brochures to many buyers at once?",
        answer:
          "Yes, as an approved WhatsApp template campaign to buyers who opted in. Each send is a marketing message charged by Meta per delivery.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-broadcast", "/whatsapp-team-inbox", "/industries/wholesale-distribution"],
    waText: "Hi TechWale! I run a real estate business and want WhatsApp CRM for my sales team.",
  },
  {
    path: "/industries/education",
    h1: "WhatsApp for education:",
    accent: "admissions that don't wait",
    sub: "Parents and students ask about courses, fees and batches on WhatsApp. Answer them all from one number, follow up every enquiry and remind on fees without a call.",
    pains: [
      "Admission season brings hundreds of enquiries a day and counsellors miss half of them.",
      "Fee reminders are made by phone, one parent at a time.",
      "Every counsellor has their own WhatsApp, so the institute can't see who followed up.",
      "Parents ask the same ten questions about fees, timings and batches.",
    ],
    plays: [
      { title: "Admission enquiry bot", desc: "The chatbot asks course, class and city, shares the brochure and fee structure, and assigns a counsellor." },
      { title: "Counsellors on one number", desc: "Every counsellor replies from the institute number with their own login." },
      { title: "Fee reminders", desc: "Utility templates remind parents of due dates and confirm payment, at Meta's lower utility rate." },
      { title: "Class and exam updates", desc: "Timetables, holidays and results to opted-in parents and students." },
      { title: "Demo class booking", desc: "Book trial classes and campus visits in the chat (appointments on ChatBox Pro)." },
      { title: "Counsellor follow-up tracking", desc: "ChatSy shows counsellors' company-phone chats and calls, so no enquiry goes cold." },
    ],
    sections: [
      {
        heading: "Admission season without missed enquiries",
        body: [
          "Most institutes lose enquiries not because counsellors don't care but because the enquiries are spread across phones. Bringing them into one [WhatsApp team inbox](/whatsapp-team-inbox) with a first-reply chatbot means every parent gets an answer in seconds and every enquiry has a named counsellor.",
          "[Vani AI](/services/ai-customer-bot) can answer course and fee questions in Hindi, Hinglish and English late at night, when parents actually have time to ask.",
        ],
      },
      {
        heading: "Keep fee messages in the utility category",
        body: [
          "Fee reminders, payment receipts and class changes are **utility** messages, which Meta charges at a fraction of the marketing rate. Keep them free of promotions so they stay in that category. See our [template guide](/guides/whatsapp-message-templates) for examples.",
        ],
      },
    ],
    faqs: [
      {
        question: "How can coaching institutes use WhatsApp for admissions?",
        answer:
          "Put the institute number on the WhatsApp Business API, use a chatbot to collect course and class details, share the brochure and fee structure automatically, and assign each enquiry to a counsellor in a shared inbox.",
      },
      {
        question: "Can I send fee reminders on WhatsApp automatically?",
        answer: "Yes, as approved utility templates. They are charged by Meta at the utility rate, which is much lower than marketing.",
      },
      {
        question: "Can parents get answers in Hindi?",
        answer: "Yes. Vani AI answers in Hindi, Hinglish and English.",
      },
    ],
    related: ["/whatsapp-team-inbox", "/whatsapp-chatbot", "/guides/whatsapp-message-templates", "/industries/healthcare"],
    waText: "Hi TechWale! I run an institute and want WhatsApp for admissions and fee reminders.",
  },
  {
    path: "/industries/ecommerce-d2c",
    h1: "WhatsApp for D2C brands:",
    accent: "sell where buyers chat",
    sub: "Confirm COD orders, recover carts, answer size and stock questions and run festive campaigns from one official number.",
    pains: [
      "COD orders get returned because nobody confirmed them.",
      "Instagram DMs and WhatsApp chats are answered by different people, or not at all.",
      "Customers ask \"is this in stock in M size?\" and wait hours for a reply.",
      "Festive campaigns go out from personal numbers that get blocked.",
    ],
    plays: [
      { title: "COD confirmation", desc: "A utility template asks the customer to confirm the order before it ships." },
      { title: "Order and delivery updates", desc: "Shipped, out for delivery and delivered messages on WhatsApp." },
      { title: "Instagram and WhatsApp together", desc: "DMs from both channels in one ChatBox inbox." },
      { title: "AI product search", desc: "Vani AI finds products, prices and offers from your catalogue (live store products on Pro)." },
      { title: "Festive and launch campaigns", desc: "Approved marketing templates with images and a Shop now button." },
      { title: "A store that loads instantly", desc: "WebCraft storefront with instant search, UPI checkout and WhatsApp order alerts." },
    ],
    sections: [
      {
        heading: "Where WhatsApp earns its keep for D2C",
        body: [
          "For Indian D2C brands, WhatsApp does three jobs: it closes sales (\"is this available?\"), it protects margin (COD confirmation reduces returns), and it brings customers back (campaigns to past buyers). [ChatBox](/services/chatbox) covers all three on the [official API](/whatsapp-business-api), with Instagram DMs in the same inbox.",
        ],
      },
      {
        heading: "Watch your message categories",
        body: [
          "Order confirmations and delivery updates are utility messages and cost far less than promotions. Mix an offer into an order update and Meta may charge it as marketing. Our [pricing guide](/guides/whatsapp-business-api-pricing-india) shows the difference in rupees.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do D2C brands use WhatsApp?",
        answer:
          "For COD order confirmation, order and delivery updates, answering product questions, abandoned cart reminders and campaigns to past buyers, all from an official WhatsApp Business API number.",
      },
      {
        question: "Can I manage Instagram DMs and WhatsApp together?",
        answer: "Yes. ChatBox brings Instagram DMs and WhatsApp chats into one shared inbox.",
      },
      {
        question: "Do order update messages cost money?",
        answer: "Yes, as utility messages at Meta's utility rate, which is much lower than the marketing rate.",
      },
    ],
    related: ["/whatsapp-broadcast", "/whatsapp-chatbot", "/guides/whatsapp-business-api-pricing-india", "/industries/wholesale-distribution"],
    waText: "Hi TechWale! I run a D2C brand and want WhatsApp for orders and campaigns.",
  },
  {
    path: "/industries/wholesale-distribution",
    h1: "WhatsApp for wholesale:",
    accent: "stock updates itself",
    sub: "Your suppliers already post stock and rates in WhatsApp groups. VendorFlow reads them, updates your inventory and website, and marks items sold when a vendor says so.",
    pains: [
      "Staff copy stock and rates from WhatsApp groups into Excel all day.",
      "An item sells twice because the vendor's \"sold\" message was missed.",
      "Retailers ask for rates on WhatsApp and wait for someone to check.",
      "Vendor ledgers are made by hand at month end.",
    ],
    plays: [
      { title: "Stock from vendor messages", desc: "VendorFlow turns normal vendor messages, even in Hinglish, into clean inventory entries." },
      { title: "Excel price lists in seconds", desc: "A vendor drops a sheet with \"Less 15%\" and thousands of items update." },
      { title: "Sold means sold", desc: "A vendor types Sold and the item comes off your website and portals at once." },
      { title: "Your margin applied", desc: "Margin or commission rules turn every vendor rate into your selling price." },
      { title: "Ledgers on request", desc: "Vendors type Statement and get a PDF ledger on WhatsApp." },
      { title: "Retailer orders to GST bill", desc: "Business CRM records orders, payments and GST invoices; Vani AI answers rate queries." },
    ],
    sections: [
      {
        heading: "Built on a live distribution network",
        body: [
          "VendorFlow runs the vendor network behind Numberwale.com across more than 100 supplier groups. It was built because the data entry was the bottleneck, not the selling. Read the full [VendorFlow details](/services/vendorflow).",
        ],
      },
      {
        heading: "From supplier group to GST invoice",
        bullets: [
          "Suppliers keep posting in WhatsApp; [VendorFlow](/services/vendorflow) keeps inventory current.",
          "Retailers ask rates on your number; [Vani AI](/services/ai-customer-bot) answers from live stock.",
          "Orders and payments go into [Business CRM](/services/crm-erp), which raises the GST bill.",
          "Your sales team's company phones stay visible on [ChatSy](/services/chatsy).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can WhatsApp messages update my inventory automatically?",
        answer:
          "Yes. VendorFlow reads stock, rate and price-list messages from your vendors' WhatsApp groups, including Excel and CSV files, and updates your inventory and website without manual entry.",
      },
      {
        question: "Do vendors need to install an app?",
        answer: "No. Vendors keep using WhatsApp the way they already do.",
      },
      {
        question: "Does it understand Hinglish messages?",
        answer: "Yes. Short forms, typos and informal Hinglish are handled.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-chatbot", "/industries/ecommerce-d2c", "/industries/real-estate"],
    waText: "Hi TechWale! I'm a wholesaler / distributor and want WhatsApp inventory automation.",
  },
  {
    path: "/industries/healthcare",
    h1: "WhatsApp for clinics:",
    accent: "fewer no-shows, calmer front desk",
    sub: "Patients book, reschedule and ask questions on WhatsApp. Handle it all from one official clinic number with reminders that go out on their own.",
    pains: [
      "The front desk phone rings all day with the same questions about timings and fees.",
      "Patients forget appointments and slots go empty.",
      "Reports and prescriptions are sent from staff members' personal phones.",
      "After-hours messages wait until morning.",
    ],
    plays: [
      { title: "Appointment booking", desc: "Patients pick a slot in the chat; the front desk confirms (appointments on ChatBox Pro)." },
      { title: "Reminders that cut no-shows", desc: "A utility template the day before and an hour before." },
      { title: "Front desk on one number", desc: "Reception, billing and the doctor's assistant share one inbox with assignment." },
      { title: "After-hours auto-reply", desc: "Timings, emergency contact and booking link outside clinic hours." },
      { title: "Reports from the clinic number", desc: "Share documents from the official number, not personal phones." },
      { title: "Health camp updates", desc: "Announcements to opted-in patients with approved templates." },
    ],
    sections: [
      {
        heading: "Keep patient data on the clinic's number",
        body: [
          "When staff use personal WhatsApp for reports and prescriptions, patient data ends up on phones the clinic doesn't control. Moving to the [official WhatsApp Business API](/whatsapp-business-api) keeps every conversation in the clinic's [team inbox](/whatsapp-team-inbox), with access you can remove when someone leaves.",
          "Only share medical information with the patient or someone they have authorised, and follow India's DPDP Act, 2023 for consent and retention.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can patients book appointments on WhatsApp?",
        answer: "Yes. ChatBox Pro includes appointment management, and reminders go out as approved utility templates.",
      },
      {
        question: "Is it safe to share medical reports on WhatsApp?",
        answer:
          "WhatsApp messages are encrypted in transit. Share reports only with the patient or an authorised person, from the clinic's official number, and follow the DPDP Act for consent and retention.",
      },
    ],
    related: ["/whatsapp-team-inbox", "/whatsapp-chatbot", "/industries/education"],
    waText: "Hi TechWale! I run a clinic and want WhatsApp for appointments and reminders.",
  },
  {
    path: "/industries/travel",
    h1: "WhatsApp for travel agencies:",
    accent: "quote fast, follow up always",
    sub: "Travellers compare three agencies on WhatsApp before they book. Reply first with a clear package, follow up on time and keep every itinerary in one place.",
    pains: [
      "Enquiries from Instagram, ads and referrals arrive on different phones.",
      "Package quotes are typed from scratch every time.",
      "Follow-ups on quoted trips are forgotten.",
      "Travellers message at midnight from a different time zone.",
    ],
    plays: [
      { title: "Instagram and WhatsApp in one inbox", desc: "Reel and ad enquiries land next to WhatsApp chats." },
      { title: "Saved package replies", desc: "Itineraries, inclusions and PDFs ready to send in a click." },
      { title: "Follow-up reminders", desc: "Quoted trips carry a reminder in Business CRM until they book or drop." },
      { title: "24/7 first reply", desc: "Vani AI answers dates, inclusions and prices when your team is offline." },
      { title: "Travel updates", desc: "Tickets, vouchers and day-before reminders as utility templates." },
      { title: "Season campaigns", desc: "Holiday offers to past travellers who opted in." },
    ],
    sections: [
      {
        heading: "Turn quotes into bookings",
        body: [
          "Travel is a follow-up business. The agency that sends a clean quote first and checks back two days later usually gets the booking. A [WhatsApp CRM](/whatsapp-crm) keeps every quote, its status and its next follow-up in one list, so nothing depends on memory.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do travel agents use WhatsApp Business API?",
        answer:
          "To reply to enquiries from one shared number, send itineraries and quotes, follow up on pending trips, share tickets and vouchers, and run seasonal campaigns to past travellers.",
      },
      {
        question: "Can my team handle Instagram enquiries too?",
        answer: "Yes. ChatBox brings Instagram DMs into the same inbox as WhatsApp.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-broadcast", "/whatsapp-chatbot"],
    waText: "Hi TechWale! I run a travel agency and want WhatsApp CRM for enquiries.",
  },
  {
    path: "/industries/automobile-dealers",
    h1: "WhatsApp for car and bike dealers:",
    accent: "enquiry to test drive",
    sub: "Buyers ask for on-road price, offers and EMI on WhatsApp before they visit. Reply first, book the test drive and keep every salesperson's follow-up visible.",
    pains: [
      "On-road price enquiries come in at night and get answered next afternoon.",
      "Every sales executive quotes from their own phone, with their own discount.",
      "Service reminders are made by phone calls nobody has time for.",
      "Leads from ads, OEM portals and walk-ins sit in different notebooks.",
    ],
    plays: [
      { title: "First reply in seconds", desc: "The chatbot asks model, variant, city and budget, shares the brochure and assigns a sales executive." },
      { title: "Test drive booking", desc: "Book the slot in the chat and send a reminder (appointments on ChatBox Pro)." },
      { title: "Every quote on record", desc: "ChatSy shows sales executives' company-phone chats and calls on one dashboard, with alerts for words like discount." },
      { title: "Service reminders", desc: "Approved utility templates for service due dates, insurance renewal and PUC." },
      { title: "Launch and festive offers", desc: "Broadcasts to opted-in enquiries when a new model or a Navratri offer goes live." },
      { title: "Lead to booking", desc: "Business CRM tracks each enquiry, follow-up and booking amount, with GST invoices." },
    ],
    sections: [
      {
        heading: "Showroom sales start on WhatsApp now",
        body: [
          "Most buyers shortlist on their phone. They message two or three dealers for the on-road price and the current offer, and visit the one that answers clearly and quickly. A [shared WhatsApp inbox](/whatsapp-team-inbox) with a first-reply chatbot means every enquiry is answered at once and has an owner by morning.",
        ],
      },
      {
        heading: "After the sale",
        body: [
          "Service, insurance renewal and accessories are where dealers earn steadily. Reminders as **utility** templates cost ₹0.1150 each plus GST in India, much less than marketing messages. Keep them free of offers so they stay utility; see our [template guide](/guides/whatsapp-message-templates).",
        ],
      },
    ],
    faqs: [
      {
        question: "How do car dealers use WhatsApp Business API?",
        answer:
          "To answer price and offer enquiries from one official number, share brochures, book test drives, follow up on quotes, and send service and insurance renewal reminders to customers who opted in.",
      },
      {
        question: "Can I see what my sales executives tell buyers on WhatsApp?",
        answer:
          "Yes, for company-owned phones. ChatSy links each phone by QR scan and shows chats and call logs on one dashboard. Use it with employee notice and a written policy.",
      },
      {
        question: "Can service reminders go out automatically?",
        answer: "Yes, as approved utility templates sent on the due date from your official number.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-team-inbox", "/whatsapp-broadcast", "/industries/real-estate"],
    waText: "Hi TechWale! I run a car / bike dealership and want WhatsApp for enquiries and service reminders.",
  },
  {
    path: "/industries/insurance-loans",
    h1: "WhatsApp for insurance and loan agents:",
    accent: "faster follow-ups, clean records",
    sub: "Customers send documents, ask about premiums and EMIs, and wait for updates on WhatsApp. Handle it from one official number, with every agent's conversations on record.",
    pains: [
      "Leads from ads and referrals go cold because nobody followed up in time.",
      "KYC documents arrive on agents' personal phones.",
      "Renewal and EMI due dates are tracked in Excel.",
      "You can't see what an agent promised a customer.",
    ],
    plays: [
      { title: "Lead qualification bot", desc: "Collects product interest, city and basic details, then assigns an agent." },
      { title: "Documents to the business number", desc: "Customers send KYC documents to the official number, not an agent's personal phone." },
      { title: "Renewal and due-date reminders", desc: "Utility templates for premium renewals and EMI due dates." },
      { title: "Agent conversations on record", desc: "ChatSy shows agents' company-phone chats and calls, with keyword alerts." },
      { title: "Follow-ups that happen", desc: "Business CRM assigns leads, sets reminders and reshuffles untouched ones." },
      { title: "Answers after hours", desc: "Vani AI answers common questions in Hindi, Hinglish and English." },
    ],
    sections: [
      {
        heading: "Trust is the product",
        body: [
          "In insurance and lending, customers worry about fraud. An official business number on the [WhatsApp Business API](/whatsapp-business-api), with a verified business and approved display name, tells them they are talking to the real company, not a random agent's phone.",
        ],
      },
      {
        heading: "Be careful with what goes on WhatsApp",
        bullets: [
          "Never ask customers to send OTPs, card numbers or passwords on WhatsApp.",
          "Collect only the documents you need, and delete them on your retention schedule under the DPDP Act, 2023.",
          "Keep promotional offers to customers who opted in, and follow your regulator's rules on what you may claim.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can insurance agents use WhatsApp Business API?",
        answer:
          "Yes. Agencies and brokers use one official number to answer enquiries, collect documents, send renewal reminders and keep agents' conversations on record, with opt-in for promotional messages.",
      },
      {
        question: "Is it safe to collect KYC documents on WhatsApp?",
        answer:
          "WhatsApp encrypts messages in transit. Collect them on the business's official number, not personal phones, ask only for what you need, and follow the DPDP Act for consent and retention.",
      },
    ],
    related: ["/whatsapp-crm", "/whatsapp-chatbot", "/whatsapp-business-api", "/industries/healthcare"],
    waText: "Hi TechWale! I'm an insurance / loan agency and want WhatsApp for leads and renewals.",
  },
  {
    path: "/industries/jewellers",
    h1: "WhatsApp for jewellers:",
    accent: "show designs, close in store",
    sub: "Customers ask for today's gold rate, new designs and prices on WhatsApp. Share them from one official number, follow up every enquiry and invite them in for the festive season.",
    pains: [
      "The same question all day: aaj ka gold rate kya hai?",
      "Design photos are sent from the owner's or salesmen's personal phones.",
      "A customer who asked for a bridal set in March is forgotten by the wedding season.",
      "Festive offers go out to broadcast lists that only reach people who saved the number.",
    ],
    plays: [
      { title: "Designs in the chat", desc: "Share collections from the product catalogue inside WhatsApp." },
      { title: "Quick answers", desc: "Saved replies and a chatbot for timings, location, making charges policy and today's rate." },
      { title: "Every enquiry has an owner", desc: "The shared inbox assigns each customer to one salesperson, with notes on budget and occasion." },
      { title: "Occasion follow-ups", desc: "Tag enquiries by occasion and date, and follow up before the wedding or festival." },
      { title: "Festive campaigns", desc: "Akshaya Tritiya, Dhanteras and wedding-season invites to opted-in customers." },
      { title: "Store visit booking", desc: "Book a visit for a private viewing (appointments on ChatBox Pro)." },
    ],
    sections: [
      {
        heading: "WhatsApp is the jeweller's window display",
        body: [
          "Customers browse designs on their phone long before they step into the store. Sharing collections and answering quickly from a [WhatsApp team inbox](/whatsapp-team-inbox) keeps that conversation with your store, not a salesman's personal phone, and every enquiry stays with the business.",
        ],
      },
      {
        heading: "Campaigns that bring people in",
        body: [
          "Festive and wedding-season messages work best when they are personal: the collection the customer asked about, an invitation to see it, and a simple way to book a visit. Send them as approved templates to people who opted in; see [WhatsApp broadcast campaigns](/whatsapp-broadcast).",
        ],
      },
    ],
    faqs: [
      {
        question: "How can jewellers use WhatsApp Business?",
        answer:
          "To share designs from a catalogue, answer rate and price questions, assign every enquiry to a salesperson, follow up before weddings and festivals, and invite opted-in customers to festive collections.",
      },
      {
        question: "Can I send gold rate updates on WhatsApp every day?",
        answer:
          "Only to customers who asked for them. Daily promotional messages are marketing templates, charged per message by Meta, and too many can hurt your number's quality rating.",
      },
    ],
    related: ["/whatsapp-team-inbox", "/whatsapp-broadcast", "/whatsapp-chatbot", "/industries/ecommerce-d2c"],
    waText: "Hi TechWale! I'm a jeweller and want WhatsApp for designs, enquiries and festive campaigns.",
  },
];
