import type { ServiceItem } from "@/types/content";

/**
 * Draft Areas of Care data grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Focus areas are clearly marked drafts
 * pending client clinical & compliance review before launch.
 *
 * Imagery currently reuses the approved Phase 04 stand-ins from
 * `public/images/home/pillar-*.webp`.
 */
export const services: readonly ServiceItem[] = [
  {
    id: "nutrition",
    slug: "nutrition",
    index: "01",
    title: "Nutrition",
    tagline: "Nourish. Restore. Optimise.",
    summary:
      "Personalised nutrition supporting hormonal, gut and metabolic health across every stage of life.",
    category: "Area of Care",
    imageSrc: "/images/home/pillar-nutrition.webp",
    imageAlt:
      "Hands in white linen sleeves holding a ceramic bowl of yogurt, fresh berries, figs, granola, and seeds by a sunlit window",
    imagePosition: "50% 54%",
    focusAreas: [
      "Hormonal & cycle nutrition",
      "Gut & digestive balance",
      "Metabolic health support",
      "Life-stage nourishment",
    ],
    ctaLabel: "Explore programmes",
    ctaHref: "/programmes/",
  },
  {
    id: "physical-wellness",
    slug: "physical-wellness",
    index: "02",
    title: "Physical Wellness",
    tagline: "Move. Strengthen. Rebuild.",
    summary:
      "Strength, mobility and physical confidence that supports the life you want to live.",
    category: "Area of Care",
    imageSrc: "/images/home/pillar-physical.webp",
    imageAlt:
      "Woman in soft-sage activewear performing a morning mobility lunge stretch on a pale mat inside a sunlit studio",
    imagePosition: "50% 50%",
    focusAreas: [
      "Functional strength & stability",
      "Mobility & joint comfort",
      "Energy & recovery pacing",
      "Return-to-movement guidance",
    ],
    ctaLabel: "Explore programmes",
    ctaHref: "/programmes/",
  },
  {
    id: "medical-care",
    slug: "medical-care",
    index: "03",
    title: "Medical Care",
    tagline: "Assess. Prevent. Treat.",
    summary:
      "Clinical evaluation, diagnosis and preventive care guided by your symptoms, history and risk factors.",
    category: "Area of Care",
    imageSrc: "/images/home/pillar-medical.webp",
    imageAlt:
      "Female physician in a tailored white coat consulting calmly with a patient across a sunlit pale oak desk",
    imagePosition: "50% 78%",
    focusAreas: [
      "Comprehensive symptom review",
      "Preventive health evaluation",
      "Individual risk assessment",
      "Coordinated care planning",
    ],
    ctaLabel: "Book consultation",
    ctaHref: "/contact/",
  },
  {
    id: "mental-emotional-wellbeing",
    slug: "mental-emotional-wellbeing",
    index: "04",
    title: "Mental & Emotional Wellbeing",
    tagline: "Understand. Heal. Thrive.",
    summary:
      "Support for stress, relationships and emotional pressures as part of whole-person care.",
    category: "Area of Care",
    imageSrc: "/images/home/pillar-mental.webp",
    imageAlt:
      "Woman seated peacefully in a sunlit cream armchair holding a clear glass of herbal tea near sheer window curtains",
    imagePosition: "50% 60%",
    focusAreas: [
      "Stress & nervous-system care",
      "Emotional transition support",
      "Sleep & restoration habits",
      "Whole-person perspective",
    ],
    ctaLabel: "Book consultation",
    ctaHref: "/contact/",
  },
];
