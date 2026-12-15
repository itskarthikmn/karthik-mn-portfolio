# Karthik M N · Portfolio

Personal portfolio website of **Karthik M N**, Junior Software Developer at Swan Digital Solutions and a 2026 Information Science & Engineering graduate. It presents my experience, projects, education, achievements and research.

Built with **React 19**, **TypeScript** and **Vite**, styled with plain CSS (light and dark themes), and ready to deploy on **Vercel** as a static site. It needs no backend, database or paid service.

## Features

- Single-page layout: Home, About, Skills, Experience, Projects, Education, Achievements, Research, Contact
- Sticky navigation that highlights the current section, with a mobile menu
- Light and dark themes that follow the system setting and remember your choice
- Responsive from 320 px phones to wide desktops
- Accessibility: skip link, semantic landmarks, labelled sections, keyboard focus styles, reduced-motion support, alt text
- SEO: meta description, canonical URL, Open Graph and Twitter cards, JSON-LD `Person` data, `robots.txt` and `sitemap.xml` generated at build time
- Content tests that block inaccurate claims and leaked secrets, and a link checker

## Project structure

```
├── index.html                # HTML shell, SEO metadata, JSON-LD
├── public/
│   ├── images/               # Profile photo, project screenshots, social preview image
│   ├── favicon.svg
│   └── 404.html              # Not-found page served by Vercel
├── scripts/check-links.mjs   # Verifies every external link responds
├── src/
│   ├── data/profile.ts       # ALL site content lives here
│   ├── data/profile.test.ts  # Accuracy, privacy and security checks
│   ├── components/           # Header, Footer, Section, ProjectCard, icons, etc.
│   ├── sections/             # One component per page section
│   ├── hooks/                # Active-section and theme hooks
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── vercel.json               # Build settings and security headers
└── vite.config.ts            # Fills in the site URL; emits robots.txt and sitemap.xml
```

## Requirements

- Node.js 20.19 or newer (22 LTS recommended)
- npm 10 or newer

## Installation

```bash
git clone https://github.com/itskarthikmn/karthik-mn-portfolio.git
cd karthik-mn-portfolio
npm install
```

## Development

```bash
npm run dev          # start the dev server at http://localhost:5173
npm test             # run the content, privacy and security tests
npm run typecheck    # TypeScript check
npm run check-links  # confirm every external link responds (needs internet)
```

## Production build

```bash
npm run build        # type-check and build into dist/
npm run preview      # serve the production build at http://localhost:4173
```

Optional: copy `.env.example` to `.env` and set `VITE_SITE_URL` to the deployed address. It is used for the canonical link, social preview tags, `robots.txt` and `sitemap.xml`. Without it the build uses `https://karthik-mn.vercel.app`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite from `vercel.json`. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Under **Environment Variables**, add `VITE_SITE_URL` with your final address, for example `https://karthik-mn.vercel.app` (no trailing slash).
5. Select **Deploy**. The free Hobby plan is enough.
6. If the address changes later (for example a custom domain), update `VITE_SITE_URL` and redeploy so the social preview and sitemap use it.

## Updating content

Edit `src/data/profile.ts`, then run `npm test` and `npm run build`.

### Link gates

Project links can be held back while a security issue in that repository is open. They are controlled by `PUBLISH_GATES` in `src/data/profile.ts`: `true` shows the link, `false` hides it. All four issues were resolved in December 2026, so every link is shown:

| Gate | Controls | Resolved by |
| --- | --- | --- |
| `bandhavyaCode` | Bandhavya Trophy source link | Gmail app password revoked and purged from history |
| `freshFruitsLive` | Fresh Fruits live-site link | Razorpay keys removed from the live site (payments off) |
| `antharJalaCode` | Anthar-Jala Watch source link | Maps keys restricted to the app; database rules locked down |
| `jarvisCode` | Personal AI Jarvis source link | Face photos and trained model purged from history |

If you turn Fresh Fruits payments back on with live keys, consider setting `freshFruitsLive` to `false` or using Razorpay test keys.

`SHOW_PHONE` controls whether the phone number appears in the Contact section (off by default).

## License

Content, photographs and project descriptions © Karthik M N. All rights reserved.
