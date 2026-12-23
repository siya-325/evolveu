# EVOLVEU — Design Decisions Log

Record of approved design decisions, provisional values, verification results, and deferred items across project phases.

---

## Approved Decisions

| Area                         | Decision                                         | Status   | Notes                                                                                                  |
| ---------------------------- | ------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------ |
| Creative direction           | **Pure Editorial Minimalism**                    | Approved | White-dominant, calm, human, spacious, professionally credible.                                        |
| Theme mode                   | Light-mode only                                  | Approved | No dark mode, `prefers-color-scheme: dark`, or theme switcher.                                         |
| Heading font                 | **Belleza** (Regular 400 only)                   | Approved | Locally hosted Latin WOFF2 (`public/fonts/belleza-latin-400.woff2`, SIL OFL 1.1).                      |
| Supporting font              | **Outfit** (variable, use 400/500/600)           | Approved | Locally hosted Latin WOFF2 (`public/fonts/outfit-latin-variable.woff2`, SIL OFL 1.1).                  |
| Belleza italic / bold        | **Prohibited**                                   | Approved | `font-synthesis: none` enforced. Use Deep Teal colour, scale, and line breaks for emphasis.            |
| Standard container           | `1360px` content width                           | Approved | Gutters accounted for separately via `calc()`.                                                         |
| Wide container               | `1600px` content width                           | Approved | Gutters accounted for separately via `calc()`.                                                         |
| Compact / Reading containers | `1120px` / `760px` content widths                | Approved | Full-bleed (`100%`, `px-0`) also provided.                                                             |
| Dominant background          | White (`#FFFFFF`)                                | Approved | ~75% white/neutral, ~15% tinted surfaces, ~8% blue, ~2% green.                                         |
| Brand accent hierarchy       | Blue primary, Green secondary                    | Approved | Green used sparingly (~2%); Deep Teal (`#286F77`) is the functional primary UI colour.                 |
| Visual motifs                | No decorative botanical/abstract motifs          | Approved | Original EVOLVEU logo retains its leaf and infinity elements; website decoration does not repeat them. |
| Icon library                 | Lucide React (`lucide-react`)                    | Approved | Outline style, 1.5–2px stroke, 16–20px functional / 24–32px feature.                                   |
| Styling architecture         | Tailwind CSS v4 + CSS custom properties          | Approved | Single source of truth in `src/app/globals.css`. No legacy `tailwind.config.*`.                        |
| Architecture                 | Frontend-only static export (`output: "export"`) | Approved | No backend, DB, auth, CMS, Server Actions, or runtime API routes.                                      |
| Design system preview        | Dev-only `*.dev.tsx` page extension              | Approved | Served at `/design-system/` during `next dev`; excluded from `out/` in `next build`.                   |

---

## Provisional Values Pending Verification

| Token           | Value     | Dependency                  | Action Required                                                                                                  |
| --------------- | --------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `--brand-blue`  | `#449FA9` | Original EVOLVEU logo asset | Asset not present in `public/images/brand/`. Extract and verify exact HEX when vector/high-res logo is supplied. |
| `--brand-green` | `#A5CD39` | Original EVOLVEU logo asset | Asset not present in `public/images/brand/`. Extract and verify exact HEX when vector/high-res logo is supplied. |

---

## Technical Verification Results (Phase 02)

- **Font assets:** Official Google Fonts Latin WOFF2 files and SIL OFL 1.1 licence files stored locally in `public/fonts/`. No runtime requests to Google Fonts.
- **Colour contrast (WCAG 2.2 AA):**
  - Dark Forest (`#193B40`) passes AAA on all approved surfaces (10.14:1 – 12.06:1).
  - Muted Slate (`#4F5F63`) passes AA on all approved surfaces (5.60:1 – 6.67:1).
  - Secondary Text (`#647477`) passes AA on White (4.88:1), Soft Aqua (4.53:1), Soft Botanical (4.58:1), and Off White (4.70:1), **but fails AA normal text on Light Aqua (4.10:1)**. Documented restriction: use Muted Slate or Dark Forest on Light Aqua.
  - Deep Teal (`#286F77`) passes AA with white text (5.78:1) and as foreground across all approved surfaces (4.86:1 – 5.78:1).
  - Evolve Blue (`#449FA9`, 3.10:1 vs white) and Evolve Green (`#A5CD39`, 1.84:1 vs white) are restricted to decorative accents and must not carry white text.
  - Interactive Border (`#6E8589`) meets WCAG 1.4.11 non-text contrast (3.28:1 – 3.90:1) on all approved surfaces.
  - Status tokens (`--error`, `--success`, `--warning`, `--info`) pass 5.61:1 – 6.57:1 on their respective tinted surfaces.
- **Typography conflict check:** Semantic utility names (`text-display`, `text-heading-1`–`4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-caption`, `text-eyebrow`) do not collide with Tailwind v4 font-size or colour utilities.
- **Static export exclusion:** `src/app/design-system/page.dev.tsx` is excluded from `out/` when `NODE_ENV=production`.

---

## Outstanding Dependencies & Deferred Phases

- **Original EVOLVEU logo asset** (SVG or high-res PNG) — required to verify exact brand blue/green values.
- **Phase 03 — Components & UI patterns (Pending):** Button variants, pill/circular-arrow CTAs, service cards, programme cards, expert profiles, life-stage cards, interactive service indexes, custom accordions, consultation forms, and global CTA sections remain unapproved and unimplemented.
- **Phase 04 — Imagery direction (Pending):** Photography style, art direction, and final media assets remain pending.
- **Phase 05 — Motion & interaction language (Pending):** Detailed Motion for React animations, scroll choreography, and `<MotionConfig>` integration remain pending. GSAP is not installed.
- **Phase 06 — Navigation & information architecture (Pending):** Final header/footer layout, mobile drawer UX, and sitemap hierarchy remain pending.
- **Approved content & healthcare compliance (Pending):** Copy, medical claims, expert credentials, legal policies, and contact details remain unapproved.
