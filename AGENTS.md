<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## EVOLVEU Design System Rules (Mandatory)

Before implementing any UI, read the approved design documentation:

- [docs/01-creative-direction.md](docs/01-creative-direction.md)
- [docs/02-design-system.md](docs/02-design-system.md)
- [docs/design-decisions.md](docs/design-decisions.md)

All development must follow these mandatory rules:

1. Always consult the approved design documentation before implementing UI.
2. Use **Lora** (variable serif, upright only — no italic) for major headings and **Figtree** (400, 500, 600, upright only) for supporting typography.
3. Never introduce a new font without explicit approval.
4. Use semantic design tokens from `src/app/globals.css` instead of arbitrary hardcoded colours.
5. Use approved container variants (`full`, `wide`, `standard`, `compact`, `reading`) from `src/components/layout/container.tsx`.
6. Use the established 4px base spacing system and section spacing utilities (`section-space-*`).
7. Maintain white-dominant **pure editorial minimalism** (light mode only — never add dark mode or theme switchers).
8. Avoid decorative botanical graphics, repetitive leaf illustrations, decorative infinity symbols, and abstract motifs. (The original EVOLVEU logo retains its own mark.)
9. Avoid repetitive card-based layouts and generic SaaS patterns.
10. Avoid heavy shadows, glassmorphism, neon effects, and saturated gradients.
11. Maintain WCAG 2.2 AA accessibility and responsive behaviour across mobile through ultra-wide viewports (including `prefers-reduced-motion` and visible focus states).
12. Preserve static export compatibility (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`). Do not add Server Actions, runtime API routes, or dynamic SSR features.
13. Do not introduce unapproved dependencies (including GSAP or extra UI/icon frameworks).
14. Do not make independent changes to the approved visual identity.
15. Do not implement future design phases (Phase 03 components, Phase 04 imagery, Phase 05 motion, Phase 06 navigation) without explicit instructions.
16. Report conflicting requirements instead of silently overriding approved decisions.
17. Keep design documentation (`docs/`) synchronised with any approved changes.
18. Keep `font-synthesis: none` on heading utilities so Lora always renders its genuine variable weights. **All text site-wide must remain upright (no italics) and strictly dark/black ink or grey (`text-charcoal`, `text-muted-slate`, `text-secondary-text`) — never coloured accent text (teal/blue/green) on headings, eyebrows, body, or links.** Create emphasis through scale, line breaks, spacing, and composition.
19. Use existing reusable foundations before introducing new abstractions.
20. Never present fabricated healthcare credentials, claims, or testimonials as factual content.
