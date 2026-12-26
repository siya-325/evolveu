import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FaqEntry {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface FaqSectionProps {
  readonly items?: readonly FaqEntry[];
  readonly headingLines?: readonly [string, string];
  readonly intro?: string;
  readonly secondaryCta?: {
    readonly label: string;
    readonly href: string;
  };
  readonly className?: string;
  readonly headingId?: string;
}

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review and replace with final
 * client-approved wording before launch (see AGENTS.md Rule #20).
 */
const defaultHomeFaqs: readonly FaqEntry[] = [
  {
    id: "connected-approach",
    question:
      "What makes EVOLVEU different from a standalone clinic or wellness app?",
    answer:
      "Instead of treating nutrition, movement, medical care, and emotional wellbeing in separate silos, EVOLVEU brings all four disciplines together into one coordinated, personalised approach built around the whole woman.",
  },
  {
    id: "who-we-support",
    question: "Who is EVOLVEU designed to support?",
    answer:
      "EVOLVEU supports women across every life stage — from menarche and early years through reproductive health, pregnancy and postpartum, perimenopause, menopause, and beyond.",
  },
  {
    id: "where-to-start",
    question: "Do I need to know which discipline to start with?",
    answer:
      "No. You do not need to piece together care on your own. An initial conversation helps understand your symptoms, history, and goals so the right combination of support can be shaped around you.",
  },
  {
    id: "how-to-begin",
    question: "How do I get started or book a consultation?",
    answer:
      "Use the consultation button to reach our team through the contact page and share what you are looking for. Next steps and availability are confirmed directly once we connect.",
  },
];

export function FaqSection({
  items = defaultHomeFaqs,
  headingLines = ["Questions,", "clearly answered."],
  intro = "A few things women often ask before beginning connected care with EVOLVEU.",
  secondaryCta = { label: "Areas of care", href: "/areas-of-care/" },
  className,
  headingId = "faq-heading",
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={cn("bg-surface-default py-16 sm:py-20 lg:py-24", className)}
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Heading, Intro & Actions */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2
              id={headingId}
              className="text-heading-2 leading-[1.08] font-medium tracking-[-0.02em] text-charcoal"
            >
              <span className="block">{headingLines[0]}</span>
              <span className="block">{headingLines[1]}</span>
            </h2>

            <p className="mt-4 max-w-[24rem] text-body-sm leading-[1.65] text-muted-slate">
              {intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <Button asChild size="default">
                <Link href="/contact/">Book Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="default">
                <Link href={secondaryCta.href}>
                  <span>{secondaryCta.label}</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Q&A Accordion */}
          <div className="lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue={items[0]?.id}
              className="w-full"
            >
              {items.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-soft-border last:border-b-0"
                >
                  <AccordionTrigger
                    className={`rounded-none font-heading text-[1.25rem] leading-[1.3] font-normal tracking-[-0.012em] text-charcoal hover:no-underline focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[1.4375rem] [&_svg]:mt-1 [&_svg]:size-5 [&_svg]:translate-y-0 [&_svg]:text-charcoal ${
                      index === 0 ? "pt-0 pb-6 sm:pb-7" : "py-6 sm:py-7"
                    }`}
                  >
                    <span className="pr-4">{item.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-body-sm leading-[1.7] text-muted-slate sm:pb-7">
                    <p className="max-w-[38rem]">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
}
