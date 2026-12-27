# Naama Kalish Reich — website

Hebrew and English informative website built with Next.js App Router, Material UI, and i18next.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Hebrew is the default language. Use the `EN` / `עב` control to switch languages; the selection is saved in the browser and the page direction changes with it.

The appointment page is available at `/booking`. It reads availability from the NestJS backend and submits booking requests to it. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_BASE_URL` to the deployed backend API URL when it is not running at `http://localhost:3001/api/v1`.

## Contact form

`isEmailEnabled` in `app/features.js` turns email on or off. While it is `false`, the email icons are hidden, `/api/contact` answers 503 without sending, and the form opens WhatsApp with a prefilled message instead. The privacy policy describes whichever is active.

When email is on, the form posts to `/api/contact`, handled by `worker/index.js`, which emails the clinic through the Cloudflare `send_email` binding in `wrangler.jsonc`. `next dev` does not serve this endpoint; to try it locally:

```sh
npm run build
npx wrangler dev
```

Delivery requires `naamakalish.com` to be set up in Cloudflare Email Service / Email Routing, with the clinic's address added and verified as a destination address.

## Staging

Pushes to `staging` deploy the `staging` environment in `wrangler.jsonc` to https://naama-kalish-reich-slp-staging.reich-nir.workers.dev, which `public/_headers` keeps out of search results. Pushes to `main` deploy production. Staging contact form messages go to the address in the staging Worker's `CONTACT_TO` secret, which must be a verified destination address in Cloudflare. Deploys require it to be set.

## Content

- Translation copy lives in `translations/he.json` and `translations/en.json` and is rendered with `t()` from `react-i18next`.
- The supplied logo and photos are served from `public/assets/`.
- Phone, clinic address, and service descriptions are draft details and should be confirmed before publishing.
