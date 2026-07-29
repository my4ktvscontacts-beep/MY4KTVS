# MY.4KTV

Premium IPTV sales site for Europe — https://my4ktvs.com

Vite + React 19 + TypeScript single-page app with a prerendered multilingual
blog (16 languages, ~950 posts).

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

The site is served on http://localhost:3000.

## Other commands

- `npm run build` — production build into `dist/`, then prerenders a static HTML
  page per blog route (`scripts/prerender.ts`).
- `npm run preview` — serve the production build locally.
- `npm run lint` — TypeScript check (`tsc --noEmit`).

## Notes

- Brand name and canonical domain live in `scripts/prerender.ts` (`SITE`,
  `BRAND`), in `index.html`, and in the `SITE` constant at the top of each
  `src/data/*BlogPosts*.ts` file.
- No analytics, ad tracking or search-console verification is wired up.
