/**
 * Runs after `vite build`: writes static HTML for every route into dist/, plus sitemap.xml,
 * robots.txt and llms.txt. Crawlers get full content and per-page meta without running JavaScript.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = resolve(root, "dist");
const ssr = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);
const { render, getSeo, getSchema, INDEXABLE_PATHS, SITE_URL, SITE_NAME, servicesData, companyContact, seoDocs } = ssr;
const [solutions, industries, guides] = ["solution", "industry", "guide"].map((k) => seoDocs.filter((d) => d.kind === k));

const template = await readFile(resolve(dist, "index.html"), "utf8");
const HEAD = /<!--seo-head-->[\s\S]*?<!--\/seo-head-->/;
if (!HEAD.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the <!--seo-head--> markers or the empty #root element");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head(path) {
  const seo = getSeo(path);
  const canonical = `${SITE_URL}${seo.path}`;
  const schema = getSchema(path);
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    seo.noindex ? "" : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    seo.noindex ? "" : `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(seo.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
    schema
      ? `<script type="application/ld+json" id="seo-jsonld" data-path="${seo.path}">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
      : "",
  ];
  return tags.filter(Boolean).join("\n    ");
}

async function page(path, file) {
  let body = await render(path);
  // React puts image preload hints ahead of the markup; they belong in <head>.
  const hints = body.match(/^(?:<link [^>]*>)+/)?.[0] ?? "";
  body = body.slice(hints.length);
  if (body.includes("<!--$!-->")) throw new Error(`Server rendering failed for ${path}`);
  const html = template
    .replace(HEAD, () => head(path) + (hints ? `\n    ${hints}` : ""))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const out = resolve(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  return body;
}

for (const path of INDEXABLE_PATHS) {
  const body = await page(path, path === "/" ? "index.html" : `${path.slice(1)}/index.html`);
  const h1 = body.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) console.warn(`  warning: ${path} has ${h1} <h1> elements`);
}
await page("/404", "404.html");

const today = new Date().toISOString().slice(0, 10);
const docOf = (p) => seoDocs.find((d) => d.path === p);
const priority = (p) => {
  const doc = docOf(p);
  if (p === "/") return "1.0";
  if (p.startsWith("/legal/")) return "0.2";
  if (doc) return doc.kind === "solution" ? "0.9" : doc.kind === "industry" ? "0.8" : "0.7";
  if (p.startsWith("/services") || ["/pricing", "/tools", "/custom-software"].includes(p)) return "0.9";
  if (["/guides", "/industries"].includes(p)) return "0.7";
  return "0.6";
};
// Search pages carry their own fact-check date; everything else changes with each deploy.
const lastmod = (p) => docOf(p)?.updated ?? today;

await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${INDEXABLE_PATHS.map((p) => {
  const s = servicesData.find((x) => p === `/services/${x.id}`);
  const image = s ? `\n    <image:image><image:loc>${SITE_URL}${s.image}</image:loc></image:image>` : "";
  return `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${lastmod(p)}</lastmod>\n    <priority>${priority(p)}</priority>${image}\n  </url>`;
}).join("\n")}
</urlset>
`
);

await writeFile(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// Plain-text summary for AI assistants and answer engines (https://llmstxt.org)
await writeFile(
  resolve(dist, "llms.txt"),
  `# ${SITE_NAME}

> ${getSeo("/").description}

Based in ${companyContact.location}. WhatsApp and phone: ${companyContact.phonePrimary}. Email: ${companyContact.email}.

## Platforms
${servicesData
  .map((s) => `- [${s.shortName}](${SITE_URL}/services/${s.id}): ${getSeo(`/services/${s.id}`).description}`)
  .join("\n")}

## About ChatBox (formerly WaveConnect)
ChatBox is TechWale's WhatsApp Business API and Instagram team inbox for Indian businesses, and an alternative to Wati, Gallabox, KwikEngage, AiSensy and Interakt. It runs on Meta's official WhatsApp Cloud API. WhatsApp chats and Instagram DMs land in one shared inbox with notes and assignment, plus a chatbot and auto-replies, product catalogue, broadcast and drip campaigns, AI chat summaries, lead and appointment management and WhatsApp voice calls (by plan). TechWale handles Meta business verification, template approval and the green tick application.
Pricing (per month; yearly / quarterly / monthly billing): Starter, up to 5 team members, ₹1,199 / ₹1,499 / ₹1,799. Growth, up to 7 members, ₹1,499 / ₹1,899 / ₹2,199. Pro, up to 10 members, ₹1,899 / ₹2,199 / ₹2,399. Custom plan above 10 members. No setup fee. Meta message charges are paid at Meta's official rates with 0% markup.
Best for: D2C and e-commerce brands, real estate, education, healthcare, travel and service businesses whose sales and support teams work on WhatsApp and Instagram.

## About ChatSy (formerly TeamWA)
ChatSy is TechWale's employee WhatsApp monitoring software for sales teams in India, and an alternative to StaffPeek, Callyzer and TeleCRM for WhatsApp tracking. Each employee links their company phone through WhatsApp Linked Devices with a QR scan (no app install). Managers then see every customer chat, call log, deleted message and keyword alert across the team in one dashboard, with team tags and role-based access.
Pricing: Starter ₹699 per month for 5 phones, Growth ₹899 for 7 phones, Pro ₹1,199 for 10 phones. Every plan has every feature. Extra phones ₹149 per month each; unlimited phones on a custom plan. No setup fee.
It is meant for company-owned numbers, used with employee notice and a written monitoring policy in line with India's DPDP Act, 2023.
Best for: real estate, brokerages, education counsellors, distributors and other sales teams that sell on WhatsApp.

## About VendorFlow
VendorFlow is TechWale's WhatsApp inventory automation bot for wholesalers, distributors and multi-vendor marketplaces in India. Vendors send stock, rates, discounts and Excel or CSV price lists in their WhatsApp groups the way they already do. VendorFlow reads the messages (including informal Hinglish), updates the inventory and website, applies the business's margin or commission rules, marks items sold when a vendor types "Sold" to stop double selling, and sends vendors PDF ledger statements on WhatsApp. It runs the live Numberwale.com vendor network across 100+ supplier groups.
Pricing (per month; yearly / quarterly / monthly billing): Starter, up to 30 vendor catalogues, ₹1,999 / ₹2,299 / ₹2,499. Growth, up to 50 catalogues, with Excel upload and AI reading, ₹2,499 / ₹2,799 / ₹2,999. Pro, up to 100 catalogues, with PDF ledgers and website/CRM sync, ₹2,999 / ₹3,299 / ₹3,499. Unlimited catalogues on request. No setup fee.
Unlike general inventory software, vendors don't need to log in anywhere: WhatsApp is the input.

## About Vani AI
Vani AI is TechWale's WhatsApp AI sales assistant for Indian businesses. It answers customers from the business's details, offers and catalogue in Hindi, Hinglish or English, searches products, and lets the team pause it, switch it off or whitelist numbers. Growth adds agent forwarding, CRM lead creation, existing-customer recognition, office timings and chat history. Pro adds live products from the TechWale store, related products, coupons and order status.
Pricing (per month; yearly / quarterly / monthly billing): Starter ₹1,299 / ₹1,499 / ₹1,799 plus ₹200 for 2,000 AI credits. Growth ₹1,799 / ₹1,999 / ₹2,299 plus ₹500 for 5,000 AI credits. Pro ₹2,299 / ₹2,499 / ₹2,799 plus ₹1,000 for 10,000 AI credits. Custom plans for industry rules and integrations. No setup fee.

## About Business CRM
Business CRM is TechWale's lead management CRM with GST billing for Indian businesses: lead se lekar GST bill tak, ek hi jagah. Leads are auto-assigned, reshuffled and followed up with reminders; website form and JustDial leads come in automatically; orders, payments and GST bills sit in the same dashboard, with a separate CA login, server hosting and daily backups. Sales + Billing adds Gallabox WhatsApp integration and ad campaign reports. Complete adds vendor accounts and commissions, Razorpay/PhonePe payments and website orders.
Pricing: Lead ₹999 per month, Sales + Billing ₹1,499, Complete ₹1,999. Extra users ₹999 per 2 users per month. Prices exclude 18% GST. Annual agreement with one month free on annual advance payment; quarterly billing is 10% higher. One-time setup fee quoted after a demo, paid 50% at start and 50% at go-live.
Not included: mobile app, calling or call recording, government e-invoicing and Tally sync.

## WebCraft and custom CRM prices
Monthly subscription for a custom website and CRM, hosting included, no setup fee: Launch ₹4,999, Automate ₹8,999 (adds an online store with online payment, and WhatsApp automation), Scale ₹14,999 (adds an AI WhatsApp assistant). Source code is not included.

## WhatsApp solutions
${solutions.map((d) => `- [${d.name}](${SITE_URL}${d.path}): ${d.metaDescription}`).join("\n")}

## By industry
${industries.map((d) => `- [${d.name}](${SITE_URL}${d.path}): ${d.metaDescription}`).join("\n")}

## Guides
${guides.map((d) => `- [${d.name}](${SITE_URL}${d.path}): ${d.answer}`).join("\n")}

## More
- [Pricing](${SITE_URL}/pricing): ${getSeo("/pricing").description}
- [Free WhatsApp Tools](${SITE_URL}/tools): ${getSeo("/tools").description}
- [Custom Software & ERP Mumbai](${SITE_URL}/custom-software): ${getSeo("/custom-software").description}
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
`
);

await rm(resolve(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${INDEXABLE_PATHS.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);
