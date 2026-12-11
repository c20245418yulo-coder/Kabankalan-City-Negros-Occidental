# Kabankalan City: Sinulog & Highland Cave Guide

A multi-page cultural heritage, tourism, and festival guide for Kabankalan City, Negros Occidental.

## Features

- Four Astro routes: `/`, `/landmarks`, `/festivals`, and `/visit`
- Reusable Astro components and data-driven landmark and festival cards
- Tailwind CSS v4 with warm alabaster, umber, ochre, and indigo design tokens
- Persistent light/dark theme preference (`localStorage`)
- GSAP timelines, ScrollTrigger reveals, reduced-motion support, and a scroll progress bar
- Responsive layouts and visitor guidance that asks guests to verify current schedules and access

## Project structure

```text
public/
└── images/
src/
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── PageHeader.astro
│   ├── Section.astro
│   ├── LandmarkCard.astro
│   ├── FestivalCard.astro
│   └── ContactForm.astro
├── data/
│   ├── landmarks.js
│   └── festivals.js
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── landmarks.astro
│   ├── festivals.astro
│   └── visit.astro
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

The static production output is generated in `dist/` and can be deployed to Vercel.

## Content and contact form

Landmark and festival access, dates, and programs can change. Confirm details through local organizers and the [City Government of Kabankalan](https://kabankalancity.gov.ph/) before visiting. The cave guide intentionally directs visitors to verify the exact site and arrange an authorized local guide.

The visitor form is a front-end preview only; it does not transmit submissions. Do not enter real personal information. A delivery service and server-side validation must be added before collecting inquiries.

## Sources

- [City Government of Kabankalan](https://kabankalancity.gov.ph/)
- [Official city resolution for the 2025 Sinulog Festival](https://kabankalancity.gov.ph/sp-resolution-no-2024-570/)
