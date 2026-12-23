# EVOLVEU Website (Phase 01 Boilerplate)

Frontend-only static website foundation for **EVOLVEU**, a women's health, wellness and longevity website. This phase establishes the project architecture, tooling, routing skeleton and design token foundation only — visual design, approved brand tokens, final copy and animations are deferred to later phases.

## Technology Stack

- **Framework:** Next.js (App Router, static export)
- **UI Library:** React 19 + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (CSS custom properties, light theme only)
- **Components:** shadcn/ui (Radix UI base, owned source in `src/components/ui/`)
- **Icons:** Lucide React
- **Animation:** Motion for React (`motion`)
- **Forms (installed for later phases):** React Hook Form, Zod, `@hookform/resolvers`
- **Code Quality:** ESLint, Prettier (`prettier-plugin-tailwindcss`)
- **Testing:** Playwright (`@playwright/test`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Environment Variables

Copy `.env.example` to `.env.local` only when approved values are available:

- `NEXT_PUBLIC_SITE_URL` — canonical production origin without a trailing slash. Leave empty until approved.
- `NEXT_PUBLIC_ENABLE_INDEXING` — set to `"true"` only when domain and content are approved. Defaults to `false` (`noindex`, `robots.txt` disallow all, empty `sitemap.xml`).
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` — optional public contact values.

Do not place secrets in `NEXT_PUBLIC_*` variables.

## Development Commands

| Command                | Description                                                |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Start Next.js development server                           |
| `npm run build`        | Build production static export to `out/`                   |
| `npm run preview`      | Preview the generated static `out/` directory on port 3000 |
| `npm run start`        | Serve the generated static `out/` directory                |
| `npm run lint`         | Run ESLint                                                 |
| `npm run typecheck`    | Generate Next.js route types and run `tsc --noEmit`        |
| `npm run format`       | Format files with Prettier                                 |
| `npm run format:check` | Check Prettier formatting                                  |
| `npm run test:e2e`     | Run Playwright smoke tests against the static export       |

First-time Playwright browser setup:

```bash
npx playwright install chromium
```

## Static Export Architecture

`next.config.ts` sets:

- `output: "export"` — generates pure static HTML/CSS/JS inside `out/`.
- `trailingSlash: true` — produces `route/index.html` for consistent static hosting.
- `images: { unoptimized: true }` — avoids requiring a runtime image optimisation server.
- `cacheComponents: false` and `partialPrefetching: false` — disabled because Next.js does not support them with static export.

Do not add Server Actions, runtime API routes, middleware, or dynamic SSR features. Any future dynamic route must export `generateStaticParams()`. Metadata routes (`sitemap.ts`, `robots.ts`) explicitly export `dynamic = "force-static"`.

## Folder Structure

```text
evolveu/
├── src/
│   ├── app/                # App Router pages, layout, globals.css, SEO routes
│   ├── components/
│   │   ├── ui/             # shadcn/ui components (button, input, label, textarea, separator, accordion, dialog, sheet)
│   │   ├── layout/         # Shared layout primitives (header, footer, container)
│   │   ├── sections/       # Reserved per-page section modules
│   │   ├── animations/     # Reserved reusable Motion components
│   │   └── providers/      # Centralised AppProviders wrapper
│   ├── content/            # Typed content modules decoupled from presentation
│   ├── config/             # Centralised site configuration (site.ts)
│   ├── hooks/              # Reserved custom React hooks
│   ├── lib/                # Shared helpers (utils.ts, metadata.ts)
│   └── types/              # Shared TypeScript interfaces
├── public/                 # Local static assets (images, icons, fonts, videos)
└── tests/e2e/              # Playwright smoke tests
```

Note: Next.js 16 uses `@tailwindcss/turbopack` directly via `next.config.ts`, so a separate `postcss.config.mjs` is not required.

## Conventions & Extension Guide

- **Server Components by default.** Add `"use client"` only when state, event handlers, browser APIs or animations are required.
- **File naming:** `kebab-case` for filenames, `PascalCase` for React components, `@/` absolute imports.
- **Adding a page:** create `src/app/<route>/page.tsx` using `createPageMetadata()`, then update `navigation` and `staticRoutes` in `src/content/navigation.ts`.
- **Adding a section/component:** place page-specific sections under `src/components/sections/<route>/`, reusable UI primitives under `src/components/ui/` (via `npx shadcn@latest add <component>` only when needed).
- **Adding content:** define types in `src/types/content.ts` and populate the corresponding file in `src/content/`.
- **Design tokens:** update provisional neutral CSS custom properties in `src/app/globals.css` (`:root` and `@theme inline`). The project is strictly light-theme only.

## Build & Deployment

Run `npm run build` and deploy the generated `out/` directory to any static hosting provider (e.g. Cloudflare Pages, Netlify, S3 + CloudFront, Vercel static output). Ensure `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ENABLE_INDEXING` are set only when launching approved content.

## Explicitly Deferred

- Visual design system, final colour palette, and final typography
- Page section layouts, hero banners, cards, and navigation menus
- Approved marketing copy, medical claims, experts, programmes, FAQs, and legal policy text
- Brand assets, photography, icons, and locally hosted fonts
- Animations (Motion components, GSAP/ScrollTrigger if later required)
- Enquiry form submission handling and integrations
- Analytics, tracking, backend services, database, authentication, payments, and scheduling
