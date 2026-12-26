import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PageHeroAction {
  readonly label: string;
  readonly href: string;
}

export interface PageHeroProps {
  readonly eyebrow: string;
  readonly headingLines: readonly [string, string];
  readonly description: string;
  readonly primaryCta?: PageHeroAction;
  readonly secondaryCta?: PageHeroAction;
  readonly className?: string;
  readonly id?: string;
}

export function PageHero({
  eyebrow,
  headingLines,
  description,
  primaryCta = { label: "Book Consultation", href: "/contact/" },
  secondaryCta,
  className,
  id = "page-hero-heading",
}: PageHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "border-b border-soft-border bg-surface-default py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="text-eyebrow tracking-[0.14em] text-secondary-text">
              {eyebrow}
            </p>
            <h1
              id={id}
              className="mt-4 text-heading-1 leading-[1.06] font-medium tracking-[-0.025em] text-charcoal"
            >
              <span className="block">{headingLines[0]}</span>
              <span className="block">{headingLines[1]}</span>
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="max-w-[26rem] text-body-sm leading-[1.65] text-muted-slate">
              {description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <Button asChild size="default">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
              {secondaryCta ? (
                <Button asChild variant="outline" size="default">
                  <Link href={secondaryCta.href}>
                    <span>{secondaryCta.label}</span>
                    <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
