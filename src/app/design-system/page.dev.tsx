import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  HeartPulse,
  Info,
  Leaf,
  Salad,
  Sparkles,
  XCircle,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "Design System Preview (Dev Only)",
  robots: {
    index: false,
    follow: false,
  },
};

const brandPalette = [
  {
    name: "Evolve Blue (Verified)",
    token: "--brand-blue",
    hex: "#50A1A5",
    swatchClass: "bg-brand-blue",
    note: "Decorative accent only (3.01:1 vs white). Extracted from logo.png.",
  },
  {
    name: "Evolve Green (Verified)",
    token: "--brand-green",
    hex: "#A4CE3A",
    swatchClass: "bg-brand-green",
    note: "Secondary decorative accent (1.83:1 vs white). Extracted from logo.png.",
  },
  {
    name: "Soft Coastal Teal",
    token: "--brand-deep-teal",
    hex: "#357F85",
    swatchClass: "bg-deep-teal",
    note: "Functional primary (4.64:1 vs white). Use #2B696E for small text on tints.",
  },
  {
    name: "Dark Forest",
    token: "--brand-dark-forest",
    hex: "#1F3438",
    swatchClass: "bg-dark-forest",
    note: "Crisp deep slate heading ink (13.07:1 vs white).",
  },
] as const;

const supportingPalette = [
  {
    name: "White",
    token: "--color-white",
    hex: "#FFFFFF",
    swatchClass: "bg-background border border-border",
    note: "Dominant primary background (~75%).",
  },
  {
    name: "Soft Aqua",
    token: "--color-soft-aqua",
    hex: "#F4F9F9",
    swatchClass: "bg-soft-aqua border border-border",
    note: "Airy mist tinted section surface.",
  },
  {
    name: "Soft Botanical",
    token: "--color-soft-botanical",
    hex: "#F6F9F0",
    swatchClass: "bg-soft-botanical border border-border",
    note: "Selective botanical-tinted surface.",
  },
  {
    name: "Off White",
    token: "--color-off-white",
    hex: "#FAFCFC",
    swatchClass: "bg-off-white border border-border",
    note: "Neutral airy alternative surface.",
  },
  {
    name: "Light Aqua",
    token: "--color-light-aqua",
    hex: "#E4F1F2",
    swatchClass: "bg-light-aqua border border-border",
    note: "Soft supporting surface & accent.",
  },
  {
    name: "Muted Slate",
    token: "--color-muted-slate",
    hex: "#4D5E61",
    swatchClass: "bg-muted-slate",
    note: "Primary body text (6.80:1 vs white).",
  },
  {
    name: "Secondary Text",
    token: "--color-secondary-text",
    hex: "#617275",
    swatchClass: "bg-secondary-text",
    note: "Supporting text (5.03:1 vs white; avoid on Light Aqua).",
  },
  {
    name: "Soft Border",
    token: "--color-soft-border",
    hex: "#DCE9EA",
    swatchClass: "bg-soft-border",
    note: "Clean airy dividers and structural borders.",
  },
  {
    name: "Interactive Border",
    token: "--color-interactive-border",
    hex: "#6D8285",
    swatchClass: "bg-interactive-border",
    note: "Accessible form/control boundary (3.51:1+ on all surfaces).",
  },
] as const;

const statusTokens = [
  {
    label: "Error",
    hex: "#B42318",
    textClass: "text-error",
    surfaceClass: "bg-error-surface border-error-border",
    icon: XCircle,
    note: "6.05:1 on error surface",
  },
  {
    label: "Success",
    hex: "#2F6F3E",
    textClass: "text-success",
    surfaceClass: "bg-success-surface border-success-border",
    icon: CheckCircle2,
    note: "5.61:1 on success surface",
  },
  {
    label: "Warning",
    hex: "#8A5300",
    textClass: "text-warning",
    surfaceClass: "bg-warning-surface border-warning-border",
    icon: AlertTriangle,
    note: "5.98:1 on warning surface",
  },
  {
    label: "Information",
    hex: "#215F73",
    textClass: "text-info",
    surfaceClass: "bg-info-surface border-info-border",
    icon: Info,
    note: "6.57:1 on info surface",
  },
] as const;

const spacingScale = [
  { px: "4px", token: "1", barClass: "w-1" },
  { px: "8px", token: "2", barClass: "w-2" },
  { px: "12px", token: "3", barClass: "w-3" },
  { px: "16px", token: "4", barClass: "w-4" },
  { px: "24px", token: "6", barClass: "w-6" },
  { px: "32px", token: "8", barClass: "w-8" },
  { px: "40px", token: "10", barClass: "w-10" },
  { px: "48px", token: "12", barClass: "w-12" },
  { px: "64px", token: "16", barClass: "w-16" },
  { px: "80px", token: "20", barClass: "w-20" },
  { px: "96px", token: "24", barClass: "w-24" },
  { px: "120px", token: "30", barClass: "w-30" },
  { px: "144px", token: "36", barClass: "w-36" },
  { px: "160px", token: "40", barClass: "w-40" },
] as const;

const radiusScale = [
  { name: "None", value: "0px", className: "rounded-none" },
  { name: "Extra small", value: "4px", className: "rounded-xs" },
  { name: "Small", value: "8px", className: "rounded-sm" },
  { name: "Medium", value: "12px", className: "rounded-md" },
  { name: "Large", value: "16px", className: "rounded-lg" },
  { name: "Extra large", value: "24px", className: "rounded-xl" },
  { name: "Full", value: "9999px", className: "rounded-full" },
] as const;

const shadowScale = [
  { name: "None (default)", className: "shadow-none" },
  { name: "Extra subtle (xs)", className: "shadow-xs" },
  { name: "Soft (sm)", className: "shadow-sm" },
  { name: "Elevated (md)", className: "shadow-md" },
] as const;

const containerVariants = [
  { variant: "full", label: "Full bleed (100%, no horizontal gutter)" },
  { variant: "wide", label: "Wide (1600px content width)" },
  { variant: "standard", label: "Standard (1360px content width — default)" },
  { variant: "compact", label: "Compact (1120px content width)" },
  { variant: "reading", label: "Reading (760px content width)" },
] as const;

export default function DesignSystemPreviewPage() {
  return (
    <div className="bg-surface-default">
      {/* Header Banner */}
      <section className="border-b border-border bg-surface-aqua section-space-compact">
        <Container>
          <p className="text-eyebrow text-deep-teal-hover">
            Internal Technical Preview — Excluded From Production Build
          </p>
          <h1 className="mt-4 text-heading-1">
            EVOLVEU <span className="text-deep-teal">Design System</span>
          </h1>
          <p className="mt-4 max-w-[60ch] text-body-lg text-muted-slate">
            Development-only reference verifying approved tokens, local Lora and
            Figtree webfonts, fluid typography, layout containers, spacing,
            surfaces, accessibility states, and shadcn/ui integration.
          </p>
        </Container>
      </section>

      {/* 1. Colour Palette */}
      <section className="border-b border-border section-space-standard">
        <Container>
          <p className="text-eyebrow text-deep-teal">01 / Colour System</p>
          <h2 className="mt-3 text-heading-2">
            Brand &amp; Supporting Palette
          </h2>

          <h3 className="mt-10 text-heading-4">Brand Palette</h3>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brandPalette.map((item) => (
              <div key={item.token} className="border border-border p-4">
                <div className={`h-20 w-full ${item.swatchClass}`} />
                <p className="mt-4 text-body-sm font-medium text-dark-forest">
                  {item.name}
                </p>
                <p className="text-caption text-secondary-text">
                  {item.hex} · <code>{item.token}</code>
                </p>
                <p className="mt-2 text-caption text-muted-slate">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-heading-4">
            Neutral &amp; Supporting Palette
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportingPalette.map((item) => (
              <div key={item.token} className="border border-border p-4">
                <div className={`h-16 w-full ${item.swatchClass}`} />
                <p className="mt-4 text-body-sm font-medium text-dark-forest">
                  {item.name}
                </p>
                <p className="text-caption text-secondary-text">
                  {item.hex} · <code>{item.token}</code>
                </p>
                <p className="mt-2 text-caption text-muted-slate">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-heading-4">
            Functional Status &amp; Disabled Tokens
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {statusTokens.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`border p-4 ${item.surfaceClass}`}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`size-5 shrink-0 ${item.textClass}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-body-sm font-medium ${item.textClass}`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-2 text-caption text-muted-slate">
                    {item.hex} · {item.note}
                  </p>
                </div>
              );
            })}
            <div className="border border-border bg-disabled-surface p-4">
              <p className="text-body-sm font-medium text-disabled-text">
                Disabled State
              </p>
              <p className="mt-2 text-caption text-muted-slate">
                Text #7A898C · Surface #EEF2F2
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Typography */}
      <section className="border-b border-border bg-surface-neutral section-space-standard">
        <Container>
          <p className="text-eyebrow text-deep-teal">02 / Typography System</p>
          <h2 className="mt-3 text-heading-2">Lora &amp; Figtree Hierarchy</h2>
          <p className="mt-4 max-w-[65ch] text-body text-muted-slate">
            Lora (variable serif with native italic) handles display and major
            headings. Editorial emphasis pairs native italic with Soft Coastal
            Teal colour, scale, and line breaks. Figtree handles functional
            headings, body text, navigation, buttons, labels, and captions.
          </p>

          <div className="mt-10 divide-y divide-border border-y border-border">
            <div className="py-8">
              <p className="text-caption text-secondary-text">
                text-display · Lora 400 · clamp(3rem → 6rem) · lh 1.05
              </p>
              <p className="mt-3 text-display text-dark-forest">
                Whole-woman <em className="text-deep-teal italic">longevity</em>
              </p>
            </div>

            <div className="py-8">
              <p className="text-caption text-secondary-text">
                text-heading-1 · Lora 400 · clamp(2.625rem → 4.75rem) · lh 1.08
              </p>
              <p className="mt-3 text-heading-1 text-dark-forest">
                Integrated care across every stage
              </p>
            </div>

            <div className="py-8">
              <p className="text-caption text-secondary-text">
                text-heading-2 · Lora 400 · clamp(2.25rem → 3.625rem) · lh 1.14
              </p>
              <p className="mt-3 text-heading-2 text-dark-forest">
                Four connected disciplines of wellbeing
              </p>
            </div>

            <div className="py-8">
              <p className="text-caption text-secondary-text">
                text-heading-3 · Lora 400 · clamp(1.625rem → 2.25rem) · lh 1.20
              </p>
              <p className="mt-3 text-heading-3 text-dark-forest">
                Nutrition, physical wellness, medical care, emotional health
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-heading-4 · Figtree 500 · clamp(1.25rem → 1.5rem) · lh 1.32
              </p>
              <p className="mt-2 text-heading-4 text-dark-forest">
                Functional heading &amp; card-level title example
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-body-lg · Figtree 400 · clamp(1.125rem → 1.25rem) · lh 1.70
              </p>
              <p className="mt-2 max-w-[65ch] text-body-lg text-muted-slate">
                Large introductory paragraph sample demonstrating comfortable
                reading rhythm and spacing across desktop and mobile viewports.
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-body · Figtree 400 · clamp(1rem → 1.125rem) · lh 1.70
              </p>
              <p className="mt-2 max-w-[65ch] text-body text-muted-slate">
                Standard body copy specimen using Figtree Regular with Muted
                Slate foreground for clear contrast and calm editorial
                readability.
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-body-sm · Figtree 400 · clamp(0.875rem → 0.9375rem) · lh
                1.55
              </p>
              <p className="mt-2 text-body-sm text-muted-slate">
                Compact supporting paragraph and UI helper copy specimen.
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-caption · Figtree 400 · 14px · lh 1.55
              </p>
              <p className="mt-2 text-caption text-secondary-text">
                Caption or image attribution metadata in Secondary Text.
              </p>
            </div>

            <div className="py-6">
              <p className="text-caption text-secondary-text">
                text-eyebrow · Figtree 500 · clamp(12px → 13px) · uppercase ·
                0.125em tracking
              </p>
              <p className="mt-2 text-eyebrow text-deep-teal">
                Section Eyebrow Label
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-border bg-background p-5">
              <p className="text-caption text-secondary-text">
                Lora · 400 &amp; Italic
              </p>
              <p className="mt-2 font-heading text-3xl text-dark-forest">
                Aa <em className="italic">Bb</em> Cc 123
              </p>
            </div>
            <div className="border border-border bg-background p-5">
              <p className="text-caption text-secondary-text">Figtree · 400</p>
              <p className="mt-2 font-body text-2xl font-normal text-dark-forest">
                Aa Bb Cc 123
              </p>
            </div>
            <div className="border border-border bg-background p-5">
              <p className="text-caption text-secondary-text">Figtree · 500</p>
              <p className="mt-2 font-body text-2xl font-medium text-dark-forest">
                Aa Bb Cc 123
              </p>
            </div>
            <div className="border border-border bg-background p-5">
              <p className="text-caption text-secondary-text">Figtree · 600</p>
              <p className="mt-2 font-body text-2xl font-semibold text-dark-forest">
                Aa Bb Cc 123
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Layout Containers & Grid */}
      <section className="border-b border-border section-space-standard">
        <Container>
          <p className="text-eyebrow text-deep-teal">03 / Layout &amp; Grid</p>
          <h2 className="mt-3 text-heading-2">Container Variants</h2>
          <p className="mt-4 max-w-[65ch] text-body text-muted-slate">
            Max widths measure content width directly, with responsive
            horizontal gutters (20px → 24px → 32px → 48px → 64px) applied
            outside content width.
          </p>
        </Container>

        <div className="mt-10 space-y-4">
          {containerVariants.map(({ variant, label }) => (
            <Container key={variant} variant={variant}>
              <div className="border border-dashed border-interactive-border bg-surface-aqua px-4 py-3 text-body-sm text-dark-forest">
                <strong className="font-medium">{variant}</strong> — {label}
              </div>
            </Container>
          ))}
        </div>

        <Container className="mt-12">
          <h3 className="text-heading-4">
            Responsive Grid (4 / 8 / 12 columns via <code>layout-grid</code>)
          </h3>
          <div className="mt-4 layout-grid">
            {Array.from({ length: 12 }, (_, index) => (
              <div
                key={index}
                className="flex h-12 items-center justify-center border border-border bg-surface-botanical text-caption font-medium text-dark-forest"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Spacing, Surfaces, Radius & Shadow */}
      <section className="border-b border-border section-space-standard">
        <Container>
          <p className="text-eyebrow text-deep-teal">
            04 / Spacing, Depth &amp; Surfaces
          </p>
          <h2 className="mt-3 text-heading-2">4px Base Spacing Scale</h2>
          <div className="mt-8 space-y-3">
            {spacingScale.map((item) => (
              <div
                key={item.px}
                className="flex items-center gap-4 text-caption"
              >
                <span className="w-16 shrink-0 text-dark-forest">
                  {item.px}
                </span>
                <span className="w-12 shrink-0 text-secondary-text">
                  sp-{item.token}
                </span>
                <div className={`h-4 bg-brand-blue ${item.barClass}`} />
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-heading-4">Background Surfaces</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-border bg-surface-default p-6">
              <p className="text-body-sm font-medium text-dark-forest">
                surface-default
              </p>
              <p className="text-caption text-secondary-text">#FFFFFF</p>
            </div>
            <div className="border border-border bg-surface-aqua p-6">
              <p className="text-body-sm font-medium text-dark-forest">
                surface-aqua
              </p>
              <p className="text-caption text-secondary-text">#F4F9F9</p>
            </div>
            <div className="border border-border bg-surface-botanical p-6">
              <p className="text-body-sm font-medium text-dark-forest">
                surface-botanical
              </p>
              <p className="text-caption text-secondary-text">#F6F9F0</p>
            </div>
            <div className="border border-border bg-surface-neutral p-6">
              <p className="text-body-sm font-medium text-dark-forest">
                surface-neutral
              </p>
              <p className="text-caption text-secondary-text">#FAFCFC</p>
            </div>
          </div>

          <h3 className="mt-14 text-heading-4">Border Radius Scale</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {radiusScale.map((item) => (
              <div key={item.name} className="flex flex-col items-start gap-2">
                <div
                  className={`h-16 w-full border border-interactive-border bg-surface-aqua ${item.className}`}
                />
                <span className="text-caption font-medium text-dark-forest">
                  {item.name}
                </span>
                <span className="text-caption text-secondary-text">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-heading-4">Minimal Shadow Scale</h3>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shadowScale.map((item) => (
              <div
                key={item.name}
                className={`border border-border bg-background p-6 ${item.className}`}
              >
                <p className="text-body-sm font-medium text-dark-forest">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Iconography & shadcn/ui Compatibility */}
      <section className="section-space-standard">
        <Container>
          <p className="text-eyebrow text-deep-teal">
            05 / Iconography, Focus &amp; Primitives
          </p>
          <h2 className="mt-3 text-heading-2">
            Lucide Icons &amp; Base shadcn/ui
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-8 border border-border p-6">
            <div className="flex items-center gap-3">
              <Salad
                className="size-4 text-deep-teal"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="text-caption text-muted-slate">16px (UI)</span>
            </div>
            <div className="flex items-center gap-3">
              <HeartPulse
                className="size-5 text-deep-teal"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="text-caption text-muted-slate">20px (UI)</span>
            </div>
            <div className="flex items-center gap-3">
              <Leaf
                className="size-6 text-deep-teal"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-caption text-muted-slate">
                24px (Feature)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles
                className="size-8 text-deep-teal"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-caption text-muted-slate">
                32px (Feature)
              </span>
            </div>
          </div>

          <Separator className="my-10" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-heading-4">Button Variants</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">
                    Editorial link
                    <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-heading-4">Button Sizes</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small (36px)</Button>
                  <Button size="default">Default (44px)</Button>
                  <Button size="lg">Large (52px)</Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-heading-4">
                  With Icons &amp; Circular Icon Controls
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button>
                    Book consultation
                    <ArrowRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button variant="outline">
                    <Calendar strokeWidth={1.75} aria-hidden="true" />
                    Schedule call
                  </Button>
                  <Button variant="secondary" size="lg">
                    Explore care
                    <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="outline"
                    aria-label="Next item (small)"
                  >
                    <ArrowRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label="Next item (default)"
                  >
                    <ArrowRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button
                    size="icon-lg"
                    variant="default"
                    aria-label="Explore (large)"
                  >
                    <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-heading-4">Form Primitives</h3>
                <div className="space-y-2">
                  <Label htmlFor="ds-input">Input specimen</Label>
                  <Input id="ds-input" placeholder="Tab here to test focus" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ds-textarea">Textarea specimen</Label>
                  <Textarea
                    id="ds-textarea"
                    placeholder="Accessible focus ring and interactive border"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-heading-4">Accordion Primitive</h3>
              <Accordion
                type="single"
                collapsible
                className="border-t border-border"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>Semantic token alignment</AccordionTrigger>
                  <AccordionContent className="text-body-sm text-muted-slate">
                    Existing shadcn/ui primitives inherit the EVOLVEU light-mode
                    tokens, borders, typography, and Deep Teal focus indicators
                    without premature Phase 03 redesign.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Reduced-motion support</AccordionTrigger>
                  <AccordionContent className="text-body-sm text-muted-slate">
                    Global CSS respects prefers-reduced-motion: reduce across
                    transitions and animations.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
