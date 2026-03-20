# Balaghat Tour and Travels

Production-ready React + Vite website for Balaghat Tour and Travels, prepared for deployment on Vercel and the domain `balaghattravels.com`.

## Stack

- React 19
- React Router
- Vite
- ESLint
- Playwright

## Local Development

```bash
npm install
npm run dev
```

## Production Checks

```bash
npm run lint
npm run build
npm run test:e2e
```

## Deployment

- Hosting target: Vercel
- Primary domain: `balaghattravels.com`
- Routing mode: `BrowserRouter`

The app now uses clean URLs with `BrowserRouter`. Vercel SPA rewrites are configured in `vercel.json` so routes like `/about` and `/packages` resolve correctly on refresh.

## Key Production Notes

- Home, packages, gallery, and contact pages use animated hero/image sections with responsive fallbacks.
- Contact and newsletter flows open WhatsApp with prefilled messages.
- Privacy Policy and Terms of Service pages are included and routed.
- Image loading is optimized with eager loading for priority hero assets and lazy loading for non-critical images.
- Reduced-motion users get a safer experience through motion fallbacks in CSS.

## Repository

- Remote: `https://github.com/nexratechnology/balaghat-travles.git`
