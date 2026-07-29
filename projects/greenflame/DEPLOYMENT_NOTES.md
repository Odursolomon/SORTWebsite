# Deployment Notes — Green Flame Initiative Website

## Website

- **Public URL:** https://greenflame.sort.co.ug
- **Project folder:** `C:\Users\Solomon Odur\Documents\GitHub\SORTWebsite\projects\greenflame`
- **Stack:** Vite + React (TypeScript) + Tailwind CSS — fully static production output
- **Vite base path:** `/` — the site is built for the root of `greenflame.sort.co.ug`

## Build

```bash
npm install
npm run build
```

The production build is emitted to `dist/` as plain static files (`index.html` + hashed assets). It can be hosted on any static web server.

## Recommended deployment

1. Run `npm run build` to produce static production files in `dist/`.
2. Host `dist/` on SORT hosting / VPS / cPanel / Netlify / Vercel, depending on availability.
   - **cPanel / VPS (Apache or Nginx):** upload the contents of `dist/` to the site document root.
   - **Netlify / Vercel:** point the site at this repository; build command `npm run build`, publish directory `dist`.
3. Configure DNS for **greenflame.sort.co.ug**:
   - **A record** pointing to the SORT server IP, or
   - **CNAME** pointing to the hosting provider's target (Netlify/Vercel).
4. Enable **HTTPS/SSL** (Let's Encrypt via cPanel/VPS, or automatic SSL on Netlify/Vercel).

## Future API

- **Planned API subdomain:** `api.greenflame.sort.co.ug`
- The website frontend is static; any future backend for the Green Flame Waste App Platform should be served from the API subdomain, not from this site.

## Future mobile-money callback URLs

- `https://api.greenflame.sort.co.ug/api/v1/payments/callback/mtn`
- `https://api.greenflame.sort.co.ug/api/v1/payments/callback/airtel`

## Security note

Do **not** expose MTN, Airtel, or payment gateway keys in the website frontend. This repository must never contain API secrets, payment credentials, or private keys. All payment gateway integration belongs server-side on `api.greenflame.sort.co.ug`.

## Content updates

All public-facing copy lives in `src/data/content.ts` (sections, pillars, team, activities, gallery labels, partnership options). Field photos can be added under `public/images/` and referenced from the content data as implementation progresses.

## Contact

- Email: info@sort.co.ug
- Website: www.sort.co.ug
