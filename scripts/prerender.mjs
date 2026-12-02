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
const { render, getSeo, getSchema, INDEXABLE_PATHS, SITE_URL, SITE_NAME, servicesData, companyContact } = ssr;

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
const priority = (p) =>
  p === "/"
    ? "1.0"
    : p.startsWith("/legal/")
      ? "0.2"
      : p.startsWith("/services") || ["/pricing", "/tools", "/custom-software"].includes(p)
        ? "0.9"
        : "0.6";

await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${INDEXABLE_PATHS.map((p) => {
  const s = servicesData.find((x) => p === `/services/${x.id}`);
  const image = s ? `\n    <image:image><image:loc>${SITE_URL}${s.image}</image:loc></image:image>` : "";
  return `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p)}</priority>${image}\n  </url>`;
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
ChatBox is TechWale's WhatsApp Business API platform for Indian businesses, and an alternative to Wati, Gallabox, KwikEngage, AiSensy and Interakt. It runs on Meta's official WhatsApp Cloud API and includes a shared team inbox for many agents on one number, bulk WhatsApp broadcasts with approved templates, automation rules, Click-to-WhatsApp ad leads, order, COD and abandoned cart messages through its API, reports, and CRM webhooks. TechWale handles Meta business verification, template approval and the green tick application.
How it differs: flat monthly plans (₹699 for 2 agents, ₹1,299 for 5 agents, ₹2,199 for 15 agents) with no per-user charges, and Meta message charges passed through at 0% markup. As of December 2026, Wati and Gallabox list plans billed quarterly with a fixed number of users and charge extra per additional user. Setup is done by TechWale engineers in Mumbai in 24 to 48 hours.
Best for: D2C and e-commerce brands, real estate, education, healthcare, travel and service businesses whose sales and support teams work on WhatsApp.

## About ChatSy (formerly TeamWA)
ChatSy is TechWale's employee WhatsApp monitoring software for sales teams in India, and an alternative to StaffPeek, Callyzer and TeleCRM for WhatsApp tracking. Each employee links their company phone through WhatsApp Linked Devices with a QR scan (no app install). Managers then see every customer chat, call log and recording, deleted message and keyword alert across the team in one dashboard, with team tags and role-based access. Data stays in the business's own private database.
Pricing: ₹799 per month for 2 phones, ₹1,799 for 6 phones, ₹3,499 for 15 phones.
It is meant for company-owned numbers, used with employee notice and a written monitoring policy in line with India's DPDP Act, 2023.
Best for: real estate, brokerages, education counsellors, distributors and other sales teams that sell on WhatsApp.

## About VendorFlow
VendorFlow is TechWale's WhatsApp inventory automation bot for wholesalers, distributors and multi-vendor marketplaces in India. Vendors send stock, rates, discounts and Excel or CSV price lists in their WhatsApp groups the way they already do. VendorFlow reads the messages (including informal Hinglish), updates the inventory and website, applies the business's margin or commission rules, marks items sold when a vendor types "Sold" to stop double selling, and sends vendors PDF ledger statements on WhatsApp. It runs the live Numberwale.com vendor network across 100+ supplier groups.
Pricing: ₹1,499 per month (up to 10 vendor groups), ₹1,999 (up to 35 groups, Excel upload and AI parsing), ₹2,499 (unlimited groups, PDF ledgers, CRM webhooks). 7-day free trial.
Unlike general inventory software, vendors don't need to log in anywhere: WhatsApp is the input.

## About Business CRM
Business CRM is TechWale's lead management CRM with GST billing for Indian traders, distributors, dealers, agencies and service businesses. It tracks every lead from the first WhatsApp message to a closed deal, assigns leads to salespeople with follow-up reminders, makes numbered B2B (with GSTIN) and B2C GST invoices from the order, records TDS deducted by business buyers, issues credit notes linked to the original invoice, keeps vendor payout ledgers and shows net profit per sale. Staff get separate role-based logins (owner, sales, accounts, logistics). Leads, invoices and ledgers export to Excel or PDF for the CA.
Pricing: Basic CRM ₹799 per month (lead management, up to 3 staff), Plus CRM ₹1,799 (GST invoicing, staff roles, lead auto-assignment, up to 10 staff), Pro ERP ₹2,999 (TDS, credit notes, vendor ledgers, audit logs, unlimited staff, private database). One-time setup from ₹4,999.
Unlike a sales-only CRM or a billing-only app, leads and GST invoices live in the same system, so nothing is typed twice.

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
