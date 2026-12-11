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

The anniversary and St. Francis feast cards use the government center and cathedral respectively as local context, not as event photographs. The public-plaza card uses a Udyakan photo taken at the plaza, not an empty-plaza view. Central Philippines State University remains marked unavailable because a verified, reusable campus photo was not found. No illustrations remain in `public/images/`; the logo is retained.

## Sources

- [City Government of Kabankalan](https://kabankalancity.gov.ph/)
- [Official city resolution for the 2025 Sinulog Festival](https://kabankalancity.gov.ph/sp-resolution-no-2024-570/)
