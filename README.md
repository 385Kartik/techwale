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
