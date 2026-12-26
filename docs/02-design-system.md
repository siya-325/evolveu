# EVOLVEU — Design System Reference (Phase 02)

Technical reference for the global design system implemented in [`src/app/globals.css`](../src/app/globals.css), [`src/app/layout.tsx`](../src/app/layout.tsx), and [`src/components/layout/container.tsx`](../src/components/layout/container.tsx).

Light mode exclusively. Built on **Tailwind CSS v4** (`@theme inline`) and **shadcn/ui** CSS custom properties with **Next.js static export** compatibility.

---

## 1. Colour System

### 1.1 Raw Brand Palette

> **Verified from logo:** `--brand-blue` (`#50A1A5`) and `--brand-green` (`#A4CE3A`) were extracted directly from `public/images/brand/logo/logo.png` (`2400×489` RGBA PNG).

| Token                     | Name              | HEX       | Notes                                                                                  |
| ------------------------- | ----------------- | --------- | -------------------------------------------------------------------------------------- |
| `--brand-blue`            | Evolve Blue       | `#50A1A5` | Decorative accent only (3.01:1 vs white). Do not use for normal text or white buttons. |
| `--brand-green`           | Evolve Green      | `#A4CE3A` | Secondary decorative accent (~2%, 1.83:1 vs white). Never use with white text.         |
| `--brand-green-accent`    | Botanical Leaf    | `#6D8F2F` | Deeper muted leaf-green decorative accent (3.74:1 vs white, 3.63:1 vs Off White).      |
| `--brand-deep-teal`       | Soft Coastal Teal | `#357F85` | Functional primary colour (4.64:1 vs white). Use `#2B696E` for small text on tints.    |
| `--brand-deep-teal-hover` | Deep Teal Hover   | `#2B696E` | Interactive hover & small text on tinted surfaces (5.42:1–6.27:1 AA everywhere).       |
| `--brand-dark-forest`     | Dark Forest       | `#1F3438` | Crisp deep slate heading ink (13.07:1 vs white).                                       |

### 1.2 Neutral & Supporting Palette

| Token                        | Name               | HEX       | Primary Purpose                                       |
| ---------------------------- | ------------------ | --------- | ----------------------------------------------------- |
| `--color-white`              | White              | `#FFFFFF` | Dominant primary background (~75%)                    |
| `--color-soft-aqua`          | Soft Aqua          | `#F4F9F9` | Airy mist tinted section background                   |
| `--color-soft-botanical`     | Soft Botanical     | `#F6F9F0` | Selective botanical-tinted background                 |
| `--color-off-white`          | Off White          | `#FAFCFC` | Neutral airy alternative background                   |
| `--color-light-aqua`         | Light Aqua         | `#E4F1F2` | Soft supporting surface and accent                    |
| `--color-charcoal`           | Dark Charcoal      | `#23272A` | Neutral heading & primary text ink (15.05:1 vs white) |
| `--color-muted-slate`        | Muted Slate        | `#4D5E61` | Primary body copy                                     |
| `--color-secondary-text`     | Secondary Text     | `#617275` | Supporting metadata and captions                      |
| `--color-soft-border`        | Soft Border        | `#DCE9EA` | Clean airy dividers and borders                       |
| `--color-interactive-border` | Interactive Border | `#6D8285` | Accessible input/control boundary                     |

### 1.3 Verified WCAG 2.2 AA Contrast Ratios

| Foreground                   | White `#FFFFFF` |    Soft Aqua `#F4F9F9` | Soft Botanical `#F6F9F0` | Off White `#FAFCFC` |         Light Aqua `#E4F1F2` |
| ---------------------------- | --------------: | ---------------------: | -----------------------: | ------------------: | ---------------------------: |
| Dark Charcoal `#23272A`      |         15.05:1 |                14.16:1 |                  14.13:1 |             14.61:1 |                      13.04:1 |
| Dark Forest `#1F3438`        |         13.07:1 |                12.30:1 |                  12.28:1 |             12.69:1 |                      11.31:1 |
| Muted Slate `#4D5E61`        |          6.80:1 |                 6.40:1 |                   6.39:1 |              6.60:1 |                       5.88:1 |
| Secondary Text `#617275`     |          5.03:1 |                 4.74:1 |                   4.73:1 |              4.89:1 | **4.35:1 (fails AA normal)** |
| Soft Coastal Teal `#357F85`  |          4.64:1 | **4.37:1 (use hover)** |   **4.36:1 (use hover)** |              4.51:1 |       **4.01:1 (use hover)** |
| Deep Teal Hover `#2B696E`    |          6.27:1 |                 5.90:1 |                   5.89:1 |              6.09:1 |                       5.42:1 |
| Interactive Border `#6D8285` |          4.05:1 |                 3.81:1 |                   3.81:1 |              3.94:1 |                       3.51:1 |

**Key contrast rules:**

- Do **not** use Secondary Text (`#617275`) for small/normal text on Light Aqua (`#E4F1F2`); use Muted Slate (`#4D5E61`) or Dark Forest (`#1F3438`) instead.
- White text on Soft Coastal Teal (`#357F85`) is **4.64:1** (AA pass). For small text/links/eyebrows placed on tinted surfaces (`Soft Aqua`, `Soft Botanical`, `Light Aqua`), use **Deep Teal Hover (`#2B696E`, 5.42:1–6.27:1)**.
- White text on Evolve Blue (`#50A1A5`, 3.01:1) and Evolve Green (`#A4CE3A`, 1.83:1) fails normal text AA.
- Interactive Border (`#6D8285`) meets WCAG 1.4.11 non-text contrast (3:1+) across all approved surfaces.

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

| Role               | Family                       | Weight(s)                   | Subset | Asset                                                   | Licence                                      |
| ------------------ | ---------------------------- | --------------------------- | ------ | ------------------------------------------------------- | -------------------------------------------- |
| Headings & display | **Lora** (variable + italic) | 400–700 (use 400 primary)   | Latin  | `public/fonts/lora-latin-variable.woff2` (+ `-italic-`) | `public/fonts/lora-OFL.txt` (SIL OFL 1.1)    |
| Body & UI          | **Figtree** (variable)       | 300–900 (use 400, 500, 600) | Latin  | `public/fonts/figtree-latin-variable.woff2`             | `public/fonts/figtree-OFL.txt` (SIL OFL 1.1) |

Both fonts are loaded locally via `next/font/local` in `src/app/layout.tsx` with:

- `display: "swap"`
- `adjustFontFallback`: `"Times New Roman"` for Lora, `"Arial"` for Figtree (reduces CLS during swap)
- Zero runtime requests to Google Fonts
- Full static export compatibility

### 2.2 Font Responsibilities & Weights

- **Lora (400 primary, upright only — no italic, `font-synthesis: none`):** Hero display, H1, H2, major H3, editorial statements, large brand messaging.
- **Figtree (400, 500, 600, upright only — no italic):** Paragraphs, navigation, buttons, forms, labels, captions, functional headings (H4), supporting information, card-level headings.

### 2.3 Editorial Emphasis & Text Colour Rule

All typography across EVOLVEU is **strictly upright (no italic)** and uses **dark/black ink or grey tokens only** (`text-dark-forest`, `text-muted-slate`, `text-secondary-text`). Do **not** use coloured accent text (teal, blue, or green) on headings, highlight words, eyebrows, body copy, or links.

Establish emphasis purposefully via:

- Deliberate line breaks
- Scale and contrast between dark ink (`#1F3438`) and neutral grey (`#4D5E61` / `#617275`)
- Hairline dividers, whitespace, and editorial composition

Keep `font-synthesis: none` so browsers never fabricate faux bold/italic styles.

### 2.4 Fluid Typography Scale

Fluid `clamp()` tokens interpolate smoothly in `rem` + `vw` from **375px** to **1440px**:

| Utility Class    | Font        | Range (Mobile → Desktop) | `clamp()` Token                                   | Line Height | Letter Spacing |
| ---------------- | ----------- | ------------------------ | ------------------------------------------------- | ----------: | -------------: |
| `text-display`   | Lora 400    | 48px → 96px              | `clamp(3rem, 1.9437rem + 4.507vw, 6rem)`          |      `1.05` |      `-0.02em` |
| `text-heading-1` | Lora 400    | 42px → 76px              | `clamp(2.625rem, 1.8768rem + 3.1925vw, 4.75rem)`  |      `1.08` |     `-0.015em` |
| `text-heading-2` | Lora 400    | 36px → 58px              | `clamp(2.25rem, 1.7658rem + 2.0657vw, 3.625rem)`  |      `1.14` |     `-0.012em` |
| `text-heading-3` | Lora 400    | 26px → 36px              | `clamp(1.625rem, 1.4049rem + 0.939vw, 2.25rem)`   |      `1.20` |     `-0.008em` |
| `text-heading-4` | Figtree 500 | 20px → 24px              | `clamp(1.25rem, 1.162rem + 0.3756vw, 1.5rem)`     |      `1.32` |     `-0.005em` |
| `text-body-lg`   | Figtree 400 | 18px → 20px              | `clamp(1.125rem, 1.081rem + 0.1878vw, 1.25rem)`   |      `1.70` |          `0em` |
| `text-body`      | Figtree 400 | 16px → 18px              | `clamp(1rem, 0.956rem + 0.1878vw, 1.125rem)`      |      `1.70` |          `0em` |
| `text-body-sm`   | Figtree 400 | 14px → 15px              | `clamp(0.875rem, 0.853rem + 0.0939vw, 0.9375rem)` |      `1.55` |          `0em` |
| `text-caption`   | Figtree 400 | 14px                     | `0.875rem`                                        |      `1.55` |          `0em` |
| `text-eyebrow`   | Figtree 500 | 12px → 13px              | `clamp(0.75rem, 0.728rem + 0.0939vw, 0.8125rem)`  |      `1.55` |      `0.125em` |

Additional family/role tokens:

- `font-heading` — Lora (`font-weight: 400; font-synthesis: none`)
- `font-body` — Figtree
- `--font-size-nav` — `1rem` (16px) mobile & desktop (weight `400`, active `500`)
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

Neutral low-opacity shadows tinted with Dark Forest (`rgb(31 52 56 / ...)`):

- `shadow-none` — default for ordinary content containers
- `shadow-xs` — extra-subtle hairline lift
- `shadow-sm` — soft floating surface
- `shadow-md` — elevated overlay (menus, dialogs)

### 4.5 Background Utilities

- `bg-surface-default` (`#FFFFFF`)
- `bg-surface-aqua` (`#F4F9F9`)
- `bg-surface-botanical` (`#F6F9F0`)
- `bg-surface-neutral` (`#FAFCFC`)
- `bg-surface-tint` (`#E4F1F2`)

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
- Skip-to-content link removed per user request (WCAG 2.2 AA `2.4.1 Bypass Blocks` conflict noted; can be restored as a subtle `focus-visible:` link later if required)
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
