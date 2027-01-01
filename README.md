# pREcure

React, Vite, and Bootstrap 5 application for Zero Waste India Management (MH) Pvt Ltd.

## Development and deployment

- `npm install` installs dependencies.
- `npm run dev` starts the local Vite server.
- `npm test` runs the Vitest suite.
- `npx eslint src` checks source files.
- `npm run build` creates the production site in `dist/`.
- Deploy `dist/` to Hostinger; `public/.htaccess` supplies SPA routing and caching.
- Connect the repository to Vercel; `vercel.json` configures the Vite build, SPA routing, and caching.

Set `VITE_SITE_URL` to the canonical production origin and `VITE_MOVEMENT_URL` to the
verified ZERO WASTE MOVEMENT website before deployment.

## Content and assets

Edit site content in `src/data/`. Campaign images in `public/media/` and certificate
previews in `public/certificates/` are labeled sample artwork and should be replaced
with approved media and current verified documents. The PDF at
`public/docs/swm-rules-sample.pdf` is a download-path sample, not an official Gazette
notification or legal advice.
