# EVOLVEU — Design Decisions Log

Record of approved design decisions, provisional values, verification results, and deferred items across project phases.

---

## Approved Decisions

| Area                         | Decision                                         | Status   | Notes                                                                                                            |
| ---------------------------- | ------------------------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------- |
| Creative direction           | **Pure Editorial Minimalism**                    | Approved | White-dominant, calm, human, spacious, professionally credible.                                                  |
| Theme mode                   | Light-mode only                                  | Approved | No dark mode, `prefers-color-scheme: dark`, or theme switcher.                                                   |
| Heading font                 | **Lora** (variable + native italic)              | Approved | Replaced Belleza for warmer harmony with `logo.png` (`public/fonts/lora-*.woff2`, SIL OFL 1.1).                  |
| Supporting font              | **Figtree** (variable, use 400/500/600)          | Approved | Replaced Outfit for soft, warm harmony beside Lora and `logo.png` (`public/fonts/figtree-latin-variable.woff2`). |
| Editorial emphasis           | Native Lora italic + Soft Coastal Teal           | Approved | `font-synthesis: none` kept so genuine variable weights and italic file are always used.                         |
| Standard container           | `1360px` content width                           | Approved | Gutters accounted for separately via `calc()`.                                                                   |
| Wide container               | `1600px` content width                           | Approved | Gutters accounted for separately via `calc()`.                                                                   |
| Compact / Reading containers | `1120px` / `760px` content widths                | Approved | Full-bleed (`100%`, `px-0`) also provided.                                                                       |
| Dominant background          | White (`#FFFFFF`)                                | Approved | ~75% white/neutral, ~15% tinted surfaces, ~8% blue, ~2% green.                                                   |
| Brand accent hierarchy       | Blue primary, Green secondary                    | Approved | Green used sparingly (~2%); Soft Coastal Teal (`#357F85` / `#2B696E`) is the functional primary UI colour.       |
| Visual motifs                | No decorative botanical/abstract motifs          | Approved | Original EVOLVEU logo retains its leaf and infinity elements; website decoration does not repeat them.           |
| Icon library                 | Lucide React (`lucide-react`)                    | Approved | Outline style, 1.5–2px stroke, 16–20px functional / 24–32px feature.                                             |
| Styling architecture         | Tailwind CSS v4 + CSS custom properties          | Approved | Single source of truth in `src/app/globals.css`. No legacy `tailwind.config.*`.                                  |
| Architecture                 | Frontend-only static export (`output: "export"`) | Approved | No backend, DB, auth, CMS, Server Actions, or runtime API routes.                                                |
| Design system preview        | Dev-only `*.dev.tsx` page extension              | Approved | Served at `/design-system/` during `next dev`; excluded from `out/` in `next build`.                             |

---

## Logo Extraction & Verified Brand Colours

| Item            | Previous Provisional | Verified from `logo.png` | Notes                                                                                                    |
| --------------- | -------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `--brand-blue`  | `#449FA9`            | `#50A1A5` (wordmark)     | Updated in `globals.css`. `3.01:1` vs white (decorative/non-text accent only).                           |
| `--brand-green` | `#A5CD39`            | `#A4CE3A` (leaf mark)    | Updated in `globals.css`. `1.83:1` vs white (secondary decorative accent ~2%, never carries white text). |
| Logo asset      | `logo.jpg` (removed) | `logo.png` (`2400×489`)  | Clean horizontal RGBA PNG (`4.91:1`, `343 KB`) used directly in Header. SVG still welcome when ready.    |

---

## Technical Verification Results (Phase 02)

- **Font assets:** Official Google Fonts Latin WOFF2 files and SIL OFL 1.1 licence files stored locally in `public/fonts/`. No runtime requests to Google Fonts.
- **Colour contrast (WCAG 2.2 AA) — Direction B: Soft Coastal Teal (approved):**
  - Soft Coastal Teal (`#357F85`) passes AA with white text (`4.64:1`) and on White (`4.64:1`) / Off White (`4.51:1`). On tinted surfaces (`Soft Aqua`, `Soft Botanical`, `Light Aqua`), use Deep Teal Hover (`#2B696E`, `5.42:1` – `6.27:1` AA everywhere) for small text/eyebrows/links.
  - Dark Forest (`#1F3438`) passes AAA on all approved surfaces (`11.31:1` – `13.07:1`).
  - Muted Slate (`#4D5E61`) passes AA on all approved surfaces (`5.88:1` – `6.80:1`).
  - Secondary Text (`#617275`) passes AA on White (`5.03:1`), Soft Aqua (`4.74:1`), Soft Botanical (`4.73:1`), and Off White (`4.89:1`), **but fails AA normal text on Light Aqua (`4.35:1`)**. Use Muted Slate or Dark Forest on Light Aqua.
  - Evolve Blue (`#50A1A5`, `3.01:1` vs white) and Evolve Green (`#A4CE3A`, `1.83:1` vs white) are restricted to decorative accents and must not carry white text.
  - Interactive Border (`#6D8285`) meets WCAG 1.4.11 non-text contrast (`3.51:1` – `4.05:1`) on all approved surfaces.
  - Status tokens (`--error`, `--success`, `--warning`, `--info`) pass `5.61:1` – `6.57:1` on their respective tinted surfaces.
- **Typography conflict check:** Semantic utility names (`text-display`, `text-heading-1`–`4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-caption`, `text-eyebrow`) do not collide with Tailwind v4 font-size or colour utilities.
- **Static export exclusion:** `src/app/design-system/page.dev.tsx` is excluded from `out/` when `NODE_ENV=production`.

---

## Outstanding Dependencies & Deferred Phases

- **Button UI primitive (`src/components/ui/button.tsx`) — Implemented:** Full-pill `default`, `secondary`, `outline`, `ghost`, `destructive`, and `icon*` variants plus inline editorial `link` variant; sizes `sm` (36px), `default` (44px), `lg` (52px), `icon-sm`, `icon`, `icon-lg`.
- **Navbar (`src/components/layout/header.tsx`) — Option A Implemented:** Single-row fixed editorial header using `public/images/brand/logo/logo.png` (`2400×489` RGBA PNG), 5 right-aligned primary links (`Areas of Care`, `Who We Support`, `Our Approach`, `Programmes`, `About`) at `16px` (`font-normal`, active `font-medium text-deep-teal-hover` with no background fill or underline), wrapped in a `44px` white capsule over the transparent homepage hero (dissolves seamlessly on solid white scrolled bar and inner pages), single Soft Coastal Teal `Book Consultation` pill CTA, hide-on-scroll-down / reveal-on-scroll-up behaviour, and accessible mobile `Sheet` drawer (`Our Experts` included in mobile menu & footer). Functional palette set to Direction B (`#357F85` / `#2B696E` / `#1F3438`).
- **Footer (`src/components/layout/footer.tsx`) — White Oversized-Logo Variant Implemented:** Pure white (`#FFFFFF`) editorial Server Component with balanced `4/4/4` grid (`Brand`, `Care`/`Explore` sitemap, and `Connect` with temporary `placeholderContact` details plus `Book Consultation` text link with `ArrowUpRight`), uniform `font-normal` `16px` Dark Forest links (hover-only `hover:text-deep-teal`, no active styling), giant soft-opacity (`0.28`) `logo.png` watermark spanning `Container variant="wide"`, and bottom legal bar (`Privacy Policy`, `Contact`).
- **Homepage Hero (`src/components/sections/home/hero-section.tsx`) — Implemented:** Full-bleed `min-h-screen` editorial hero using `public/images/home/hero-north-indian.webp` (`2688×1512`, fair-light North Indian clean-girl portrait holding a healthy food bowl with bright sheer-curtain left negative space) and heading-only copy (`Care designed / for every stage / of womanhood` in solid upright Dark Forest `Lora`, no eyebrow, paragraph, buttons, italic, or teal accent). Fork-holding edit deferred while `gemini-nano-banana-3` returns HTTP 503.
- **Logo SVG follow-up:** Replace `logo.png` (`343 KB`) with the designer's vector SVG when available for smaller transfer size and resolution-independent crispness.
- **Phase 03 — Remaining components (Pending):** Service cards, programme cards, expert profiles, life-stage cards, interactive service indexes, custom accordions, consultation forms, and global CTA sections remain unapproved and unimplemented.
- **Phase 04 — Imagery direction (Pending):** Photography style, art direction, and final media assets remain pending.
- **Phase 05 — Motion & interaction language (Pending):** Detailed Motion for React animations, scroll choreography, and `<MotionConfig>` integration remain pending. GSAP is not installed.
- **Phase 06 — Navigation & information architecture (Pending):** Final header/footer layout, mobile drawer UX, and sitemap hierarchy remain pending.
- **Approved content & healthcare compliance (Pending):** Copy, medical claims, expert credentials, legal policies, and contact details remain unapproved.
