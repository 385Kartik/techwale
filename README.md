# TechWale (techwale.in)

> **Building Business with Technology**  
> Sovereign WhatsApp engines, sales CRM, automated porting & enterprise software suites.

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + Lucide Icons
- **Deployment:** Apache2 / Ubuntu on `techwale.in`

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
The output will be placed in the `dist/` directory.

## SEO
`npm run build` prerenders every route to static HTML and generates `sitemap.xml`, `robots.txt` and `llms.txt` into `dist/`.

- Titles and descriptions: `src/seo/meta.ts` (also holds `SITE_URL`)
- Structured data (JSON-LD): `src/seo/schema.ts`
- New page: add its route in `src/App.tsx` and its meta in `src/seo/meta.ts`
- Apache: upload all of `dist/` including `.htaccess` (needs `mod_rewrite`, `mod_headers`, `AllowOverride All`)

### IndexNow (Bing)
The key file `public/6307e4ac6d38fcf0b631cc878257242c.txt` is served at the site root (the key is public by design). After every push to `main`, the `IndexNow` GitHub Action builds the site before and after the push, finds pages whose visible content changed, waits until they are live, and submits only those to IndexNow (Bing, Yandex and others; Google does not use IndexNow).

- Submit every page: Actions → IndexNow → Run workflow, or `npm run indexnow -- all`
- Submit specific pages: `npm run indexnow -- /guides/some-page /whatsapp-crm`
