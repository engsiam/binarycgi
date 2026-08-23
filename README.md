# BinaryCGI — Agency Website Starter Template

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack_Start-latest-FF4159)](https://tanstack.com/start)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-animated-EF008B?logo=framer&logoColor=white)](https://motion.dev)
[![Zustand](https://img.shields.io/badge/Zustand-state-F97316)](https://zustand.docs.pmnd.rs)
[![Vercel](https://img.shields.io/badge/Vercel-ready-000000?logo=vercel&logoColor=white)](https://vercel.com)

A production-ready, full-stack digital agency starter template. Dark-first design,
scroll-driven animations and a **fully static data layer** — deploys anywhere
(Vercel, Netlify, Cloudflare, any Node host) with zero database setup.

---

## Features

- **Full-stack type safety** — end-to-end typed routes, loaders and server functions via TanStack Start + Router
- **SSR + streaming** — server-rendered pages with SEO-ready meta tags per route
- **Static data layer** — all content lives in typed TypeScript constants under `src/data/`, no runtime database required
- **Tailwind CSS v4** — CSS-first `@theme` design tokens, custom utilities (`bg-grid`, `container-site`, `mask-fade-x`)
- **Motion system** — scroll reveals, staggered grids, animated counters, infinite marquee, scroll-progress bar, mobile menu transitions
- **Zustand state management** — zero `useState`; dedicated UI store and form state machine with Zod validation
- **Reusable component library** — `Button`, `Card`, `Badge`, `Field`, `Section`, `SectionHeading`, dynamic icons
- **Contact form** — client + server validation through a server function (wire it to Resend / a DB in minutes)
- **Case study pages** — dynamic `/work/$slug` routes with next-project navigation
- **Self-hosted fonts** — Inter Variable + Space Grotesk Variable via Fontsource

## Tech Stack

| Layer      | Technology                              |
| ---------- | --------------------------------------- |
| Framework  | TanStack Start (Vite 8 + Nitro)         |
| UI         | React 19, Tailwind CSS v4, lucide-react |
| Animation  | Framer Motion                           |
| State      | Zustand                                 |
| Data       | Typed static constants (`src/data/`)    |
| Validation | Zod 4                                   |
| Language   | TypeScript (strict mode)                |

## Quick Start

**Prerequisites:** Node.js 20.19+ (22 recommended), npm 10+

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). That's it — no database,
no migrations, no environment variables.

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the development server                 |
| `npm run build`   | Production build + TypeScript check          |
| `npm run preview` | Preview the production build locally         |
| `npm run start`   | Run the built Node server (`.output/server`) |

## Project Structure

```
├── public/
│   └── images/projects/     # Case study artwork
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── motion/          # Reveal, StaggerGroup, Counter, Marquee
│   │   ├── sections/        # Hero, Services, Work, Process, Pricing…
│   │   └── ui/              # Button, Card, Badge, Field, Icon…
│   ├── data/
│   │   ├── projects.ts      # Portfolio case studies
│   │   ├── services.ts      # Service offerings
│   │   ├── testimonials.ts  # Client quotes
│   │   └── plans.ts         # Pricing plans
│   ├── lib/
│   │   ├── constants.ts     # Site config, nav, footer, stats…
│   │   ├── schemas.ts       # Shared Zod schemas
│   │   ├── types.ts         # Domain models
│   │   └── utils.ts         # cn() helper
│   ├── routes/
│   │   ├── __root.tsx       # App shell, SEO, scroll progress
│   │   ├── index.tsx        # Home page
│   │   ├── work.$slug.tsx   # Case study detail
│   │   └── contact.tsx      # Contact form
│   ├── server/
│   │   └── queries.ts       # Server functions (data access layer)
│   ├── stores/
│   │   ├── ui-store.ts      # Navbar / menu / scroll state
│   │   └── contact-store.ts # Contact form state machine
│   └── styles/
│       └── app.css          # Tailwind v4 theme tokens
└── vite.config.ts           # TanStack Start + Tailwind plugins
```

## Architecture

```
┌─────────────┴─────────────┐
│   src/data/*.ts (static)  │   typed content constants
└─────────────┬─────────────┘
              ▼
┌───────────────────────────┐    SSR     ┌──────────────┐
│  Server Functions          │ ────────▶  │  Route Views │
│  (src/server/queries.ts)   │ ◀────────  │  (React 19)  │
└───────────────────────────┘   JSON     └──────────────┘
                                              │ hydration
                                              ▼
                                     ┌──────────────────┐
                                     │  Zustand stores  │
                                     └──────────────────┘
```

1. All content is defined as typed arrays in `src/data/` — edit a file, refresh the page.
2. Server functions wrap the data with sorting/lookup logic and keep the API surface ready for a real backend.
3. Route loaders call these functions during SSR; pages stream fully rendered HTML.
4. Client-side state is handled exclusively by Zustand — no `useState` anywhere.
5. The contact form validates with Zod on both client and server; submissions are logged by the handler.

## Customization Guide

### Branding & static content

Edit `src/lib/constants.ts` — agency name, email, nav links, footer columns,
socials, process steps, stats and budget options all live there.

### Portfolio & CMS-style content

Edit the typed files in `src/data/`:

| File                     | Powers                        |
| ------------------------ | ----------------------------- |
| `src/data/projects.ts`   | Work grid + `/work/$slug`     |
| `src/data/services.ts`   | Services section cards        |
| `src/data/testimonials.ts` | Testimonials section        |
| `src/data/plans.ts`      | Pricing section               |

### Design tokens

Colors, fonts and animations are defined CSS-first in `src/styles/app.css`
under `@theme`. Change the accent:

```css
@theme {
  --color-accent-400: #c8f94a; /* your brand color */
}
```

### Wire up a real backend later

The server-function layer is your seam. To persist contact messages or serve
content from a database:

1. Install an ORM/email SDK (e.g. `prisma`, `drizzle-orm`, or `resend`)
2. Replace the body of `submitContact` in `src/server/queries.ts`
3. Point the read handlers at your database instead of `src/data/*`

The component/store contract stays identical.

## Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel deploy --prod
```

Or import the repo in the Vercel dashboard — framework preset and build
command are auto-detected (build: `npm run build`, output: Nitro/Vercel).

### Any Node host

```bash
npm run build
npm run start   # serves .output/server/index.mjs
```

Works on Fly.io, Railway, Render, VPS, Docker. No environment variables required.

## Browser Support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari 15.4+). Uses CSS
custom properties, `mask-image`, and modern JS — no IE11 support.

## License

MIT — use it for client work, products, or your own agency.
