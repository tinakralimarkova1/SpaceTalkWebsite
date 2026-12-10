# NYU Space Talks

History, Politics, Astroculture

## Technology

- Next.js
- React
- TypeScript
- Supabase
- Vercel

## Local development

1. Install dependencies with `npm install`.
2. Configure `.env.local` using `.env.example`. Follow the newsletter setup guide for the Google Apps Script URL and shared secret. Supabase is not required by the current main-branch pages.
3. Start the website with `npm run dev`.
4. Open http://localhost:3000.

## Checks before release

- `npm test`: isolated newsletter regression tests; no real Sheets writes or emails.
- `npm run lint`: ESLint checks.
- `npm run build`: production build and TypeScript checks.
- `npm audit`: dependency vulnerability check.
- `npm run test:browser`: Chrome/WebKit layout and accessibility tests against a running website. See the accessibility guide for setup.
- Complete the live signup acceptance test in the newsletter guide after changing either the website or the deployed Apps Script.

## Documentation

Link behavior: external web links (including NYU pages and Zoom registration) open in a new tab with `rel="noopener noreferrer"`. Internal pages, section anchors, and hosted PDFs stay in the current tab; downloads keep their download behavior. Email links use the default mail handler.

The shared header uses the supplied NYU Arts & Science logo at `public/nyu-arts-and-science.svg`. Its link to `https://as.nyu.edu` is maintained in `app/components/SiteHeader.tsx`; sizing is in `app/globals.css`.

The browser-tab icon is `public/space-black.png`, copied from the supplied transparent PNG. All pages use this icon through the metadata in `app/layout.tsx`; its versioned URL forces browsers to refresh their favicon cache when the icon changes.

Search and social metadata use `https://www.space-talks.com` as the canonical site URL. Shared values and per-page metadata are in `app/site-metadata.ts`; `app/robots.ts` and `app/sitemap.ts` generate the corresponding public files. Social previews reuse the browser-tab icon at `public/space-black.png`. If the canonical host changes, update `SITE_URL` before deployment and configure the other hostname to redirect to it in Vercel.

Typography uses four shared tokens in `app/globals.css`: `--font-xl` (3.5rem / 56px), `--font-lg` (2rem / 32px), `--font-md` (1.25rem / 20px), and `--font-sm` (1rem / 16px). These are the default sizes at a 16px root font; they respect user text resizing. Hero h1 titles retain their larger container-responsive title sizes. The primary navigation is also an intentional exception on phones up to 600px wide: 0.8125rem (13px) links fit on one row with 44px-tall tap targets, while still allowing wrapping with enlarged text. Keep all other text on the shared scale.

- [Vercel deployment checklist](docs/DEPLOYMENT_CHECKLIST.md)
- [Backend and Supabase setup](docs/BACKEND_SETUP.md)
- [Newsletter form and Google Sheets setup](docs/NEWSLETTER_FORM.md)
- [Poster archive](docs/POSTERS.md)
- [Accessibility checks](docs/ACCESSIBILITY.md)
- [Archive content and sources](docs/ARCHIVE_CONTENT.md)
