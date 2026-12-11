# Kabankalan City: Sinulog & Highland Cave Guide

A multi-page cultural heritage, tourism, and festival guide for Kabankalan City, Negros Occidental.

## Features

- Four Astro routes: `/`, `/landmarks`, `/festivals`, and `/visit`
- Reusable Astro components and data-driven landmark and festival cards
- Tailwind CSS v4 with warm alabaster, umber, ochre, and indigo design tokens
- Persistent light/dark theme preference (`localStorage`)
- GSAP timelines, ScrollTrigger reveals, reduced-motion support, and a scroll progress bar
- Responsive layouts and visitor guidance that asks guests to verify current schedules and access
- Locally bundled WebP destination photography with accessible alt text and visible source/license credits

## Project structure

```text
public/
└── images/
src/
├── components/
│   ├── ImageFigure.astro
│   ├── Header.astro
│   ├── Footer.astro
│   ├── PageHeader.astro
│   ├── Section.astro
│   ├── LandmarkCard.astro
│   ├── FestivalCard.astro
│   └── ContactForm.astro
├── data/
│   ├── images.js
│   ├── landmarks.js
│   └── festivals.js
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── landmarks.astro
│   ├── festivals.astro
│   ├── visit.astro
│   ├── thanks.astro
│   ├── error.astro
│   └── api/
│       └── contact.js
├── scripts/
│   ├── animations.js
│   └── theme.js
└── styles/
    └── global.css
```

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
npm run build
```

The Vercel adapter builds the server-rendered contact endpoint and the static site assets. Deploy the project through Vercel; `.vercel/` and `dist/` are generated build output.

## Content and contact form

Landmark and festival access, dates, and programs can change. Confirm details through local organizers and the [City Government of Kabankalan](https://kabankalancity.gov.ph/) before visiting. The cave guide intentionally directs visitors to verify the exact site and arrange an authorized local guide.

The `/visit` form posts to the server-only `/api/contact` endpoint. The endpoint validates required fields, email format, message length, and a honeypot before sending with Resend. Successful submissions are redirected to `/thanks`; failures remain visible on the form. The API key is never sent to browser code.

### Configure Resend locally

Create a project-root `.env` (next to `package.json`) using `.env.example` as a template. Set:

```env
RESEND_API_KEY=re_your_actual_resend_api_key
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=c20245418.yulo@csav.edu.ph
```

Keep the real API key only in the ignored `.env`; never commit it. The Resend testing sender `onboarding@resend.dev` is restricted to recipients permitted by your Resend account. For other recipients or a custom sender, verify a sending domain in Resend and use an address on that verified domain as `CONTACT_FROM_EMAIL`.

### Deploy to Vercel

In **Vercel → Project → Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` for each environment you deploy (Production, Preview, and Development as applicable). Set `CONTACT_TO_EMAIL` to `c20245418.yulo@csav.edu.ph`. Do not add a `PUBLIC_` prefix to the API key. Redeploy after changing variables so the server function receives the updated settings.

To test, restart the local dev server after editing `.env`, submit a test inquiry at `/visit`, and check the receiving inbox and spam folder for **New Tourism Inquiry - Kabankalan City Website**. A successful response means Resend accepted the email for delivery; verify actual inbox delivery separately. On Vercel, make the same test using the deployed `/visit` page after configuring the project variables.

## Images and attribution

Only verified local photographs are shown. The reusable `ImageFigure.astro` component displays a source and license for each bundled photo. When a matching photo could not be sourced, the card displays an explicit unavailable message rather than an illustration or unrelated image.

| Local photo | Source and attribution | Use / accuracy note |
| --- | --- | --- |
| `mag-aso-falls.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mag-asoFallsKabankalanNegrosOcc.jpg), Godopeta7410, CC BY-SA 4.0 | Mag-aso Falls |
| `mag-aso-resort.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mag-aso_waterfalls_resort.jpg), Choi2451, CC BY-SA 3.0 | Mag-aso Waterfalls Resort; not Balicaocao Highland Resort |
| `mag-aso-cave.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Caveman%27s_View.jpg), Aaron Ruy Musa, CC BY-SA 4.0 | Cave view categorized at Mag-aso Falls; current access is unverified |
| `kabankalan-cathedral.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kabankalan_City_Cathedral,_Negros_Occidental.jpg), Joelaldor, CC BY-SA 4.0 | Saint Francis Xavier Cathedral |
| `kabankalan-cathedral-night.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KabankalanAerialCathedral.jpg), HavenHost, CC BY-SA 4.0 | Aerial night view of the cathedral |
| `balicaocao-highland-resort.webp` | [Kabankalan City Tourism Office](https://kabankalancity.gov.ph/tourism/eco-tourism/), used with permission | Balicaocao Highland Resort |
| `sinulog-celebration.webp` | [City Government of Kabankalan](https://kabankalancity.gov.ph/tourism/cultural-heritage/), used with permission | Sinulog sa Kabankalan performer |
| `udyakan-festival.webp` | [City Government of Kabankalan](https://kabankalancity.gov.ph/tourism/cultural-heritage/), used with permission | Udyakan Festival performance at the city public plaza |
| `kabankalan-government-center.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KabankalanCityGovernmentCenter.jpg), Godopeta7410, CC BY-SA 4.0 | Kabankalan City Government Center |
| `kabankalan-lions-arch.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KabankalanCityLionsArch.jpg), Godopeta7410, CC BY-SA 4.0 | Kabankalan City Lion's Arch |

The anniversary and St. Francis feast cards use the government center and cathedral respectively as local context, not as event photographs. The public-plaza card uses a Udyakan photo taken at the plaza, not an empty-plaza view. No illustrations remain in `public/images/`; the logo is retained.

## Sources

- [City Government of Kabankalan](https://kabankalancity.gov.ph/)
- [Official city resolution for the 2025 Sinulog Festival](https://kabankalancity.gov.ph/sp-resolution-no-2024-570/)
