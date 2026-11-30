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
      : p.startsWith("/services") || ["/pricing", "/compare", "/tools", "/custom-software"].includes(p)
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

## More
- [Pricing](${SITE_URL}/pricing): ${getSeo("/pricing").description}
- [Compare vs Wati & Gallabox](${SITE_URL}/compare): ${getSeo("/compare").description}
- [Free WhatsApp Tools](${SITE_URL}/tools): ${getSeo("/tools").description}
- [Custom Software & ERP Mumbai](${SITE_URL}/custom-software): ${getSeo("/custom-software").description}
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
`
);

await rm(resolve(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${INDEXABLE_PATHS.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);
