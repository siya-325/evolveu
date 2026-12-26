import type { ComponentType } from "react";

import { Container } from "@/components/layout/container";
import {
  AssessIllustration,
  EvolveIllustration,
  ListenIllustration,
  PersonaliseIllustration,
  SupportIllustration,
} from "@/components/sections/home/our-approach-icons";

interface ApproachStep {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly Illustration: ComponentType<{ readonly className?: string }>;
}

const approachSteps: readonly ApproachStep[] = [
  {
    id: "listen",
    title: "Listen",
    summary: "Your story, heard first.",
    Illustration: ListenIllustration,
  },
  {
    id: "assess",
    title: "Assess",
    summary: "The full health picture.",
    Illustration: AssessIllustration,
  },
  {
    id: "personalise",
    title: "Personalise",
    summary: "Built for real life.",
    Illustration: PersonaliseIllustration,
  },
  {
    id: "support",
    title: "Support",
    summary: "Guided every week.",
    Illustration: SupportIllustration,
  },
  {
    id: "evolve",
    title: "Evolve",
    summary: "Care that grows with you.",
    Illustration: EvolveIllustration,
  },
];

export function OurApproachSection() {
  return (
    <section
      aria-labelledby="our-approach-heading"
      className="bg-surface-neutral py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          <h2
            id="our-approach-heading"
            className="text-heading-2 leading-[1.1] font-medium tracking-[-0.02em] text-charcoal"
          >
            <span className="block">From first conversation</span>
            <span className="mt-0.5 block">
              to connected{" "}
              <span className="inline-flex items-center whitespace-nowrap">
                <span>care.</span>
                <span
                  aria-hidden="true"
                  className="ml-3.5 inline-block h-[2px] w-10 shrink-0 bg-brand-blue sm:ml-4 sm:w-14 lg:ml-5 lg:w-16"
                />
              </span>
            </span>
          </h2>

          <ul className="mt-12 grid grid-cols-1 gap-8 sm:mt-14 lg:mt-16 lg:grid-cols-5 lg:gap-8">
            {approachSteps.map((step, index) => {
              const { Illustration } = step;
              const isLast = index === approachSteps.length - 1;

              return (
                <li
                  key={step.id}
                  className="group relative flex flex-col items-start"
                >
                  <div className="relative flex w-full items-center">
                    <Illustration className="size-18 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:size-20 lg:size-[5.25rem]" />

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="ml-4 hidden h-px flex-1 bg-brand-blue/30 lg:mr-1 lg:block"
                      />
                    )}
                  </div>

                  <h3 className="mt-5 font-heading text-[1.5rem] leading-[1.2] font-normal tracking-[-0.015em] text-charcoal sm:mt-6">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[13rem] text-body-sm leading-[1.55] text-muted-slate">
                    {step.summary}
                  </p>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="mt-7 ml-8 block h-7 w-px bg-brand-blue/30 lg:hidden"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
