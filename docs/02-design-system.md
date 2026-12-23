# EVOLVEU — Design System Reference (Phase 02)

Technical reference for the global design system implemented in [`src/app/globals.css`](../src/app/globals.css), [`src/app/layout.tsx`](../src/app/layout.tsx), and [`src/components/layout/container.tsx`](../src/components/layout/container.tsx).

Light mode exclusively. Built on **Tailwind CSS v4** (`@theme inline`) and **shadcn/ui** CSS custom properties with **Next.js static export** compatibility.

---

## 1. Colour System

### 1.1 Raw Brand Palette

> **Verification notice:** The original EVOLVEU logo asset is not yet present in `public/images/brand/`. `#449FA9` and `#A5CD39` are provisional approximations pending extraction from the original vector/high-res logo.

| Token                     | Name                       | HEX       | Notes                                                                                       |
| ------------------------- | -------------------------- | --------- | ------------------------------------------------------------------------------------------- |
| `--brand-blue`            | Evolve Blue (provisional)  | `#449FA9` | Decorative accent only (3.10:1 vs white). Do not use for normal text or white-text buttons. |
| `--brand-green`           | Evolve Green (provisional) | `#A5CD39` | Secondary decorative accent (~2%, 1.84:1 vs white). Never use with white text.              |
| `--brand-deep-teal`       | Deep Teal                  | `#286F77` | Functional primary colour (5.78:1 vs white).                                                |
| `--brand-deep-teal-hover` | Deep Teal Hover            | `#205B61` | Interactive hover shade (7.69:1 vs white).                                                  |
| `--brand-dark-forest`     | Dark Forest                | `#193B40` | Primary heading colour (12.06:1 vs white).                                                  |

### 1.2 Neutral & Supporting Palette

| Token                        | Name               | HEX       | Primary Purpose                       |
| ---------------------------- | ------------------ | --------- | ------------------------------------- |
| `--color-white`              | White              | `#FFFFFF` | Dominant primary background (~75%)    |
| `--color-soft-aqua`          | Soft Aqua          | `#F0F8F8` | Alternative tinted section background |
| `--color-soft-botanical`     | Soft Botanical     | `#F6F9EF` | Selective tinted background           |
| `--color-off-white`          | Off White          | `#FAFBF9` | Neutral alternative background        |
| `--color-light-aqua`         | Light Aqua         | `#DCEFF0` | Supporting surface and subtle accent  |
| `--color-muted-slate`        | Muted Slate        | `#4F5F63` | Primary body copy                     |
| `--color-secondary-text`     | Secondary Text     | `#647477` | Supporting metadata and captions      |
| `--color-soft-border`        | Soft Border        | `#DCE7E8` | Thin dividers and structural borders  |
| `--color-interactive-border` | Interactive Border | `#6E8589` | Accessible input/control boundary     |

### 1.3 Verified WCAG 2.2 AA Contrast Ratios

| Foreground                   | White `#FFFFFF` | Soft Aqua `#F0F8F8` | Soft Botanical `#F6F9EF` | Off White `#FAFBF9` |         Light Aqua `#DCEFF0` |
| ---------------------------- | --------------: | ------------------: | -----------------------: | ------------------: | ---------------------------: |
| Dark Forest `#193B40`        |         12.06:1 |             11.19:1 |                  11.32:1 |             11.62:1 |                      10.14:1 |
| Muted Slate `#4F5F63`        |          6.67:1 |              6.19:1 |                   6.26:1 |              6.42:1 |                       5.60:1 |
| Secondary Text `#647477`     |          4.88:1 |              4.53:1 |                   4.58:1 |              4.70:1 | **4.10:1 (fails AA normal)** |
| Deep Teal `#286F77`          |          5.78:1 |              5.37:1 |                   5.43:1 |              5.57:1 |                       4.86:1 |
| Interactive Border `#6E8589` |          3.90:1 |              3.62:1 |                   3.67:1 |              3.76:1 |                       3.28:1 |

**Key contrast rules:**

- Do **not** use Secondary Text (`#647477`) for small/normal text on Light Aqua (`#DCEFF0`); use Muted Slate (`#4F5F63`) or Dark Forest (`#193B40`) instead.
- White text on Deep Teal (`#286F77`) is **5.78:1** (AA pass). White text on Evolve Blue (`#449FA9`, 3.10:1) and Evolve Green (`#A5CD39`, 1.84:1) fails normal text AA.
- Interactive Border (`#6E8589`) meets WCAG 1.4.11 non-text contrast (3:1+) across all approved surfaces.

### 1.4 Semantic Status & State Tokens

These functional tokens are reserved for feedback and UI state — never decorative branding.

| State               | Foreground Token              | Surface Token                    | Border Token                   |     Text/Surface Contrast |
| ------------------- | ----------------------------- | -------------------------------- | ------------------------------ | ------------------------: |
| Error / Destructive | `--error` (`#B42318`)         | `--error-surface` (`#FEF3F2`)    | `--error-border` (`#F2C6C2`)   |                    6.05:1 |
| Success             | `--success` (`#2F6F3E`)       | `--success-surface` (`#F1F8F2`)  | `--success-border` (`#C5E0CA`) |                    5.61:1 |
| Warning             | `--warning` (`#8A5300`)       | `--warning-surface` (`#FEF8EC`)  | `--warning-border` (`#F0D7A6`) |                    5.98:1 |
| Information         | `--info` (`#215F73`)          | `--info-surface` (`#F0F7F9`)     | `--info-border` (`#C2DBE3`)    |                    6.57:1 |
| Disabled            | `--disabled-text` (`#7A898C`) | `--disabled-surface` (`#EEF2F2`) | `--border` (`#DCE7E8`)         | Exempt (disabled control) |

### 1.5 Approximate Visual Distribution

- ~75% White and neutral whitespace
- ~15% Subtle tinted backgrounds (`surface-aqua`, `surface-botanical`, `surface-neutral`)
- ~8% Blue brand accents
- ~2% Green brand accents

---

## 2. Typography System

### 2.1 Approved Font Families & Local Hosting

| Role               | Family                | Weight(s)                   | Subset | Asset                                      | Licence                                      |
| ------------------ | --------------------- | --------------------------- | ------ | ------------------------------------------ | -------------------------------------------- |
| Headings & display | **Belleza**           | 400 (Regular only)          | Latin  | `public/fonts/belleza-latin-400.woff2`     | `public/fonts/belleza-OFL.txt` (SIL OFL 1.1) |
| Body & UI          | **Outfit** (variable) | 100–900 (use 400, 500, 600) | Latin  | `public/fonts/outfit-latin-variable.woff2` | `public/fonts/outfit-OFL.txt` (SIL OFL 1.1)  |

Both fonts are loaded locally via `next/font/local` in `src/app/layout.tsx` with:

- `display: "swap"`
- `adjustFontFallback: "Arial"` (reduces CLS during swap)
- Zero runtime requests to Google Fonts
- Full static export compatibility

### 2.2 Font Responsibilities & Weights

- **Belleza (400 only, `font-synthesis: none`):** Hero display, H1, H2, major H3, editorial statements, large brand messaging. **Never** apply bold or synthetic italic.
- **Outfit (400, 500, 600):** Paragraphs, navigation, buttons, forms, labels, captions, functional headings (H4), supporting information, card-level headings.

### 2.3 Editorial Emphasis

Because Belleza has no native italic variant, create emphasis using:

- Deep Teal (`text-deep-teal`) colour contrast on selected words
- Deliberate line breaks
- Scale and editorial composition

Do **not** introduce a third font or synthetic italics.

### 2.4 Fluid Typography Scale

Fluid `clamp()` tokens interpolate smoothly in `rem` + `vw` from **375px** to **1440px**:

| Utility Class    | Font        | Range (Mobile → Desktop) | `clamp()` Token                                   | Line Height | Letter Spacing |
| ---------------- | ----------- | ------------------------ | ------------------------------------------------- | ----------: | -------------: |
| `text-display`   | Belleza 400 | 48px → 96px              | `clamp(3rem, 1.9437rem + 4.507vw, 6rem)`          |      `1.05` |      `-0.02em` |
| `text-heading-1` | Belleza 400 | 42px → 76px              | `clamp(2.625rem, 1.8768rem + 3.1925vw, 4.75rem)`  |      `1.08` |     `-0.015em` |
| `text-heading-2` | Belleza 400 | 36px → 58px              | `clamp(2.25rem, 1.7658rem + 2.0657vw, 3.625rem)`  |      `1.14` |     `-0.012em` |
| `text-heading-3` | Belleza 400 | 26px → 36px              | `clamp(1.625rem, 1.4049rem + 0.939vw, 2.25rem)`   |      `1.20` |     `-0.008em` |
| `text-heading-4` | Outfit 500  | 20px → 24px              | `clamp(1.25rem, 1.162rem + 0.3756vw, 1.5rem)`     |      `1.32` |     `-0.005em` |
| `text-body-lg`   | Outfit 400  | 18px → 20px              | `clamp(1.125rem, 1.081rem + 0.1878vw, 1.25rem)`   |      `1.70` |          `0em` |
| `text-body`      | Outfit 400  | 16px → 18px              | `clamp(1rem, 0.956rem + 0.1878vw, 1.125rem)`      |      `1.70` |          `0em` |
| `text-body-sm`   | Outfit 400  | 14px → 15px              | `clamp(0.875rem, 0.853rem + 0.0939vw, 0.9375rem)` |      `1.55` |          `0em` |
| `text-caption`   | Outfit 400  | 14px                     | `0.875rem`                                        |      `1.55` |          `0em` |
| `text-eyebrow`   | Outfit 500  | 12px → 13px              | `clamp(0.75rem, 0.728rem + 0.0939vw, 0.8125rem)`  |      `1.55` |      `0.125em` |

Additional family/role tokens:

- `font-heading` — Belleza (`font-weight: 400; font-synthesis: none`)
- `font-body` — Outfit
- `--font-size-nav` — `1rem` (16px) mobile, `0.9375rem` (15px) desktop (`>= 1024px`)
- `--font-size-button` — `0.9375rem` (15px)

Visual typography utilities remain independent of semantic HTML heading levels (`<h1>`–`<h6>`).

---

## 3. Layout Architecture & Grid

### 3.1 Container Component (`src/components/layout/container.tsx`)

```tsx
import { Container } from "@/components/layout/container";

<Container>Default standard (1360px content width)</Container>
<Container variant="wide">Wide editorial (1600px)</Container>
<Container variant="compact">Focused content (1120px)</Container>
<Container variant="reading">Long-form text (760px)</Container>
<Container variant="full" as="section">Edge-to-edge full bleed (no gutters)</Container>
```

Max widths represent **inner content widths**. Horizontal gutters are added via `calc(var(--container-*) + (var(--page-gutter-x) * 2))` so full-width content matches exact specifications. The `full` variant renders with `px-0` so nesting a standard container inside a full-bleed band never duplicates gutters.

### 3.2 Responsive Gutters

| Breakpoint            | Min Width | Gutter (`--page-gutter-x`) |
| --------------------- | --------: | -------------------------: |
| Small mobile (base)   |     `0px` |         `20px` (`1.25rem`) |
| Large mobile (`sm`)   |   `640px` |          `24px` (`1.5rem`) |
| Tablet (`md`)         |   `768px` |            `32px` (`2rem`) |
| Small desktop (`lg`)  |  `1024px` |            `48px` (`3rem`) |
| Large desktop (`2xl`) |  `1536px` |            `64px` (`4rem`) |

### 3.3 Responsive Grid (`layout-grid` utility)

- Mobile (`base`): **4 columns**, `20px` gap
- Tablet (`md`, `>=768px`): **8 columns**, `24px` gap
- Desktop (`lg`, `>=1024px`): **12 columns**, `32px` gap

---

## 4. Spacing, Radius, Shadows & Backgrounds

### 4.1 4px Base Spacing Scale

Tailwind v4's native `0.25rem` (`4px`) spacing unit provides the full approved scale without overriding defaults: `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 144, 160px` (`1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 30, 36, 40`).

### 4.2 Section Spacing Utilities

| Utility                  | Mobile → Desktop | Token                        |
| ------------------------ | ---------------- | ---------------------------- |
| `section-space-none`     | `0px`            | —                            |
| `section-space-compact`  | `48px → 80px`    | `--section-spacing-compact`  |
| `section-space-standard` | `64px → 120px`   | `--section-spacing-standard` |
| `section-space-spacious` | `96px → 160px`   | `--section-spacing-spacious` |

### 4.3 Border Radius Tokens

| Token / Utility                   |    Value |
| --------------------------------- | -------: |
| `rounded-none`                    |    `0px` |
| `rounded-xs`                      |    `4px` |
| `rounded-sm` (`--radius` default) |    `8px` |
| `rounded-md`                      |   `12px` |
| `rounded-lg`                      |   `16px` |
| `rounded-xl`                      |   `24px` |
| `rounded-full`                    | `9999px` |

Specific component-level radius rules (including pill CTAs) will be finalised in Phase 03.

### 4.4 Minimal Shadow Scale

Neutral low-opacity shadows tinted with Dark Forest (`rgb(25 59 64 / ...)`):

- `shadow-none` — default for ordinary content containers
- `shadow-xs` — extra-subtle hairline lift
- `shadow-sm` — soft floating surface
- `shadow-md` — elevated overlay (menus, dialogs)

### 4.5 Background Utilities

- `bg-surface-default` (`#FFFFFF`)
- `bg-surface-aqua` (`#F0F8F8`)
- `bg-surface-botanical` (`#F6F9EF`)
- `bg-surface-neutral` (`#FAFBF9`)
- `bg-surface-tint` (`#DCEFF0`)

Only subtle, low-contrast ambient gradients using approved supporting palette colours are permitted. Never apply saturated blue-to-green gradients, animated gradients, or gradient text.

---

## 5. Iconography

- Library: **Lucide React** (`lucide-react`) only.
- Style: Outline icons, `strokeWidth` `1.5–2px`.
- Functional UI sizes: `16px` (`size-4`) to `20px` (`size-5`).
- Feature sizes: `24px` (`size-6`) to `32px` (`size-8`).
- Default colour: Deep Teal (`text-deep-teal`), or semantic feedback colour for status indicators.
- Always mark decorative icons `aria-hidden="true"`. Provide accessible names for icon-only controls.

---

## 6. Responsive Breakpoints

| Token |           Min Width | Target        |
| ----- | ------------------: | ------------- |
| Base  |               `0px` | Mobile        |
| `sm`  |   `640px` (`40rem`) | Large mobile  |
| `md`  |   `768px` (`48rem`) | Tablet        |
| `lg`  |  `1024px` (`64rem`) | Small desktop |
| `xl`  |  `1280px` (`80rem`) | Desktop       |
| `2xl` |  `1536px` (`96rem`) | Large desktop |
| `3xl` | `1920px` (`120rem`) | Ultra-wide    |

---

## 7. Accessibility Foundation (WCAG 2.2 AA)

- Semantic HTML landmarks (`<header>`, `<main id="main-content">`, `<footer>`, `<nav>`)
- Skip-to-content link in `src/app/layout.tsx`
- Visible 2px Deep Teal `:focus-visible` outline (`outline-offset: 2px`)
- Keyboard-accessible shadcn/ui primitives (Radix UI)
- `prefers-reduced-motion: reduce` support in global CSS (and `<MotionConfig reducedMotion="user">` planned for Phase 05)
- Comfortable interactive target size target: `>=44px` where practical in Phase 03+ components
- Meaning never communicated through colour alone
- Light-mode only (`color-scheme: light`)

---

## 8. Tailwind CSS v4 & shadcn/ui Integration

- Tokens live exclusively in `src/app/globals.css` (`:root` for values, `@theme inline` for Tailwind utility mappings).
- No legacy `tailwind.config.*` file is used.
- shadcn/ui theme variables (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`) alias the EVOLVEU semantic tokens directly.
- Component-level redesign (button styles, cards, navigation, forms) is deferred to Phase 03.

---

## 9. Development-Only Design System Preview

Inspect the live design system during local development at:

```text
http://localhost:3000/design-system/
```

Implemented in `src/app/design-system/page.dev.tsx`. `next.config.ts` enables the `.dev.tsx` page extension **only** when `NODE_ENV === "development"`, guaranteeing `/design-system/` is excluded from production static export (`out/`).
