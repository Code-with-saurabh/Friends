<div align="center">

# The One Where We Never Grow Up

**A cinematic FRIENDS × HIMYM friendship scrapbook — React · GSAP · Lenis**

[![Live Demo](https://img.shields.io/badge/LIVE-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://friends-wanzar.netlify.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com)
[![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-0f0f0f?style=for-the-badge&logo=vercel&logoColor=white)](https://lenis.darkroom.engineering)

**→ [friends-wanzar.netlify.app](https://friends-wanzar.netlify.app/) ←**

</div>

---

A single-page, scroll-driven scrapbook of our first trip to **Mumbai, December 2026** — 196 real photos, five friends (*Saurabh, Meet, Aayush, Balue, Mitraj*), and every cliché we love from **FRIENDS** and **How I Met Your Mother**, blended into one cinematic experience.

No stock photos. No templates. Every image on the page is ours.

![Hero](screenshots/01-hero.jpg)

---

## Preview

| | |
|:--:|:--:|
| ![Story](screenshots/02-story.jpg) | ![Crew](screenshots/03-crew.jpg) |
| **02 — The Story** (pinned scrub) | **03 — The Crew** |
| ![Wall](screenshots/04-wall.jpg) | ![Moments](screenshots/05-moments.jpg) |
| **04 — Memory Wall** (draggable) | **05 — Legendary Moments** (tilt cards) |
| ![Quotes](screenshots/06-quotes.jpg) | ![Exhibit](screenshots/07-exhibit.jpg) |
| **06 — Quotes** (pinned scrub) | **07 — The Exhibition** (196 photos) |
| ![Nav](screenshots/08-nav.jpg) | ![Finale](screenshots/09-finale.jpg) |
| **Dotted F·R·I·E·N·D·S nav** | **08 — The Finale** (cut-text) |

<div align="center">

![Mobile](screenshots/10-mobile-quotes.jpg)

*Fully responsive — every section tested on mobile viewports*

</div>

---

## Sections

| # | Section | Signature move |
|---|---------|----------------|
| 01 | **Hero** | Parallax layers, split-text headline, scroll cue |
| 02 | **The Story** | Pinned scroll-scrub timeline |
| 03 | **The Crew** | Five friends, five archetype cards |
| 04 | **Memory Wall** | Free-drag photo wall with inertia |
| 05 | **Legendary Moments** | 3D tilt event cards |
| 06 | **Quotes** | Pinned scrub through 8 mixed FRIENDS × HIMYM quotes |
| 07 | **The Exhibition** | All 196 photos — filters + lightbox gallery |
| 08 | **The Finale** | Scroll-reveal cut-text sign-off |

Plus: **preloader**, **smooth scroll (Lenis)**, **custom cursor**, **grain overlay**, **magnetic buttons**, **reduced-motion fallback**.

## Built with

- **React 19** + **Vite 8** — fast DX, zero config
- **GSAP 3.15** — `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `@gsap/react`
- **Lenis** — buttery smooth scrolling wired into ScrollTrigger
- **Plain CSS** with design tokens (`src/styles/variables.css`) — no UI framework
- **Google Fonts** — Playfair Display · DM Sans · Caveat · Special Elite
- **lucide-react** icons · **puppeteer-core** for QA

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the build → http://localhost:4173
npm run lint       # oxlint
```

## QA

```bash
npm run preview    # in one terminal
node qa.mjs        # in another — writes screenshots to qa/
```

`qa.mjs` drives the built site with puppeteer-core + system Chrome, scrolls every section, exercises filters / lightbox / nav / mobile viewports, and asserts **zero console errors**. The `qa/` folder is git-ignored; curated shots live in [`screenshots/`](screenshots/).

## SEO & metadata

- Full meta head: title, description, keywords, canonical, robots, geo tags
- Open Graph + Twitter cards (1600×900 card image)
- **JSON-LD graph**: `WebSite` · `CollectionPage` · 5 × `Person` · `Place` (Mumbai) · `Event`
- `sitemap.xml`, `robots.txt`, `site.webmanifest`
- Dog-selfie favicon + 192/512/apple-touch icons (generated from the same photo)

## Project structure

```
site/
├── public/
│   ├── images/            # 196 optimized photos (img-001 … img-196)
│   ├── favicon.png        # the dogs 🐶
│   ├── icon-192.png / icon-512.png / apple-touch-icon.png
│   ├── robots.txt / sitemap.xml / site.webmanifest
│   └── google*.html       # Search Console verification
├── screenshots/           # curated QA shots (used in this README)
├── src/
│   ├── animations/        # gsapConfig, lenis setup, easing, magnetic…
│   ├── components/        # Cursor, Grain, Loader, Nav, Lightbox…
│   ├── data/              # photos.js, quotes.js, moments.js …
│   ├── sections/          # Hero, Story, Crew, Wall, Moments,
│   │                      # Quotes, Exhibit, Finale
│   └── styles/            # variables.css, global.css, sections.css
├── qa.mjs                 # puppeteer QA harness
└── vite.config.js
```

## Credits

- **Photos** — personal, from our Mumbai trip (December 2026)
- **Quotes** — *FRIENDS* (Warner Bros.) and *How I Met Your Mother* (CBS), used as homage
- **Fonts** — [Google Fonts](https://fonts.google.com)
- **Animations** — [GSAP](https://gsap.com) · [Lenis](https://lenis.darkroom.engineering)

---

<div align="center">

*No one tells you it gets weird. No one tells you it gets this good.*

</div>
