# TechWale SEO playbook

The rules the daily SEO agent and any person editing search pages follow. Goal: rank techwale.in for the
category searches Indian buyers make when they look at Gallabox, Wati, Interakt, AiSensy or Zoho
(WhatsApp CRM, WhatsApp Business API, team inbox, chatbot, broadcast, green tick, industry and how-to
searches), and be the source AI answers quote.

## Brand rules (from the owner)

- **No competitor comparison pages.** No "X vs TechWale", no "X alternative" pages, no competitor price
  tables. We win on our own category pages, industry pages and guides. Professional, not combative.
- Light "Dukaan ka WhatsApp" design only. Reuse `SeoDocPage`; never add pill badges, eyebrow labels,
  floating cards or dark sections.
- Plain English an Indian shop owner understands. Hinglish phrases where customers really use them.

## Facts rules

- Product facts (plans, prices, limits, features) come only from `src/data/services.ts`,
  `src/data/plainCopy.ts` and `src/data/serviceDetailsExtras.ts`. Never invent a feature, integration,
  customer, number, review or result.
- Meta / WhatsApp facts must be checked against Meta's own pages
  (developers.facebook.com/docs/whatsapp, business.whatsapp.com) on the day you write them. Put the
  month and year next to any rate ("as of December 2026").
- When a fact on a page changes, fix it everywhere (`grep -ri` the old wording) and bump that page's
  `updated` date in `src/data/seo-pages/catalog.ts`.

## How search pages are built

- `src/data/seo-pages/catalog.ts`: path, name, `<title>`, meta description, updated date. Small; ships
  in the main bundle for menus, head tags and the sitemap.
- `solutions.ts`, `industries.ts`, `guides.ts`: the page copy, joined to the catalog by `path`. Loaded
  only with the page. `content.ts` throws at build time if a catalog entry has no copy or a `related`
  link points nowhere.
- New pages are picked up automatically by routing, prerender, sitemap, llms.txt, footer and hubs.
- Body strings support `[label](/path)` links and `**bold**`.

## On-page standard for every page

- `<title>`: main keyword first, 60 characters or fewer, ends with `| TechWale` when it fits.
- Meta description: 140 to 160 characters, says what the reader gets.
- One H1 (the prerender step warns otherwise). H2s that match how people phrase the search.
- Guides open with a 2 to 3 sentence `answer` that fully answers the search (AI engines quote this).
- 3 to 5 FAQs phrased like real searches; they become FAQPage structured data.
- At least 3 internal links in the copy plus 3 to 5 `related` pages. Every new page gets linked from at
  least one older page too.
- No keyword stuffing. Write for the reader; one page per search intent (check `seo/keywords.md` so two
  pages never target the same keyword).

## Daily loop (what the scheduled agent does)

1. Pull latest `main`, branch `seo/daily-YYYY-MM-DD`.
2. Check visibility for the tracked keywords in `seo/keywords.md` and log to `seo/rankings.csv`.
3. Check competitor sitemaps for new pages and note topics we don't cover.
4. Make **one** improvement: a new guide or industry page from the backlog, or a refresh of the weakest
   existing page. Quality over volume.
5. `npm run build` must pass with no new warnings. Commit, push the branch, open a PR to `main` with the
   report. A person merges; merging deploys.
6. Write the day's report to `seo/reports/YYYY-MM-DD.md`.

## One-time setup only the owner can do

- Google Search Console: verify `techwale.in`, submit `https://techwale.in/sitemap.xml`.
- Bing Webmaster Tools: import from Search Console (also feeds ChatGPT and Copilot search).
- Google Business Profile for the Mumbai office, same name, address and phone as the site.
- Listings on G2, Capterra, GetApp, SaaSworthy, Techjockey and SoftwareSuggest, with real customer reviews.
