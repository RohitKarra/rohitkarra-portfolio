# Engineering Portfolio Template — Next.js + WebGL GLSL

A sleek, zero-bloat interactive engineering portfolio template powered by **Next.js App Router**, **TypeScript**, and a custom **Ashima 3D Simplex Noise WebGL GLSL topographic shader**—built for DevOps, SRE, Platform, and Software Engineers.

**Live Demo:** [rohitkarra.vercel.app](https://rohitkarra.vercel.app/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FRohitKarra%2Frohitkarra-portfolio)

---

## Highlights

- **Real-Time WebGL GLSL Topographic Backdrop** — Custom raw WebGL fragment shader implementing 3-octave domain-warped Ashima 3D Simplex Noise (`snoise`) with finite-difference gradient-normalized hairline contours. Responds subtly to cursor movement and scroll depth with live HUD mode toggles (`contours`, `flow`, `still`) and zero heavy 3D engine overhead.
- **Cinema-Style Glyph Scramble Titles** — `GlyphScramble` transitions headlines smoothly from CJK/Katakana glyphs into English on load, on scroll-into-view, and on cycling hero specialties, respecting `prefers-reduced-motion`.
- **Corner-Anchored Architectural HUD & `⌘K` Command Palette** — Floating monogram pill, clean top navigation, keyboard-driven `⌘K` / `Ctrl+K` quick launcher (case studies, theme switch, one-click email copy, social links), bottom-left live chapter tracker, and bottom-right shader controls.
- **Playable Live Project Visualizations** — Each showcase plate includes an interactive 60fps HTML5 Canvas visualization (`Simulate Failover`, `Compare Reactive CPU vs KEDA`, `Inject S3 Drift`, `Inject EICAR`, `Upstream Constellation`).
- **Deep-Dive ADR Case Studies (`/projects/[slug]`)** — Statically prerendered pages with playable step-by-step architecture drills, verification checklists, and benchmark comparison tables.
- **Dark & Light Themes** — Smoked graphite + glacial teal dark mode paired with warm studio paper light mode, persisted in `localStorage` with zero flash on load.
- **Built-in Contact API (`/api/contact`)** — Honeypot-protected serverless Next.js route with validation and optional [Resend](https://resend.com) email delivery.

---

## Quick Start

### 1. Use This Template
Click **Use this template** on GitHub (or click the **Deploy with Vercel** button above), or clone locally:

```bash
git clone https://github.com/RohitKarra/rohitkarra-portfolio.git my-portfolio
cd my-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Production Build Check

```bash
npm run build
npm start
```

---

## Customization Guide

All portfolio content is centralized so you can adapt the entire site in minutes:

| What to Customize | File |
| --- | --- |
| Name, bio, email, GitHub/LinkedIn URLs, avatar, projects, benchmarks, drills & open-source PRs | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Rotating hero specialty lines & headline metrics | [`src/components/Hero.tsx`](src/components/Hero.tsx) |
| Color palette, typography scale, dark/light tokens & layout | [`src/app/globals.css`](src/app/globals.css) |
| WebGL GLSL shader colors, contour density & animation speed | [`src/components/TopographicShader.tsx`](src/components/TopographicShader.tsx) |
| Action-title scramble glyph set & timing | [`src/components/GlyphScramble.tsx`](src/components/GlyphScramble.tsx) |
| Interactive per-project gallery visualizations | [`src/components/LiveProjectViz.tsx`](src/components/LiveProjectViz.tsx) |
| Fonts (`Syne`, `DM Sans`, `JetBrains Mono`) & SEO metadata | [`src/app/layout.tsx`](src/app/layout.tsx) |
| Monogram & favicon | [`public/favicon.svg`](public/favicon.svg) |

### Optional: Email Delivery for the Contact Form

Copy `.env.example` to `.env.local` (or add these variables in **Vercel Project Settings → Environment Variables**):

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=you@example.com
```

Without `RESEND_API_KEY`, `/api/contact` still validates inputs and returns `200 OK` so the form works cleanly out of the box.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── humans.txt
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts      # Contact form serverless handler
│   │   ├── contact/page.tsx          # Direct channels & contact form
│   │   ├── projects/[slug]/page.tsx  # Static ADR case study pages
│   │   ├── globals.css               # Dark/light tokens & layout styles
│   │   ├── layout.tsx                # Fonts, theme init & shader provider
│   │   └── page.tsx                  # Landing page
│   ├── components/
│   │   ├── TopographicShader.tsx     # Ashima 3D Simplex Noise WebGL shader
│   │   ├── ShaderContext.tsx         # Shared shader mode state
│   │   ├── GlyphScramble.tsx         # CJK-to-English title decoder
│   │   ├── Navbar.tsx                # Corner HUD & ⌘K command palette
│   │   ├── Hero.tsx                  # Editorial hero & cycling specialties
│   │   ├── SystemsBento.tsx          # Filterable project showcase plates
│   │   ├── LiveProjectViz.tsx        # Playable per-project canvas visuals
│   │   ├── DrillExplorer.tsx         # Interactive ADR architecture drills
│   │   ├── OpenSourceWall.tsx        # Filterable upstream PR ledger
│   │   ├── CapabilitiesSection.tsx   # Profile & engineering domains
│   │   ├── ThemeProvider.tsx         # Dark/light mode context
│   │   └── Footer.tsx
│   └── data/
│       └── portfolio.ts              # Single source of truth for all content
├── .env.example
├── LICENSE
└── next.config.ts
```

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Static Site Generation)
- **Language:** TypeScript + React 19
- **Graphics:** Raw WebGL GLSL (Ashima 3D Simplex Noise) + HTML5 Canvas 2D
- **Typography:** Syne, DM Sans, JetBrains Mono (`next/font/google`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** [Vercel](https://vercel.com/)

## Credits

- 3D Simplex Noise GLSL implementation adapted from [ashima/webgl-noise](https://github.com/ashima/webgl-noise) (MIT License).
- Creative direction inspired by modern WebGL developer portfolios such as [HamishMW/portfolio](https://github.com/HamishMW/portfolio).

## License

MIT — see [LICENSE](LICENSE) for details. Feel free to fork, customize, and deploy for your own portfolio.
