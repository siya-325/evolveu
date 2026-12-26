export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavigationConfig {
  readonly primary: readonly NavItem[];
  readonly secondary: readonly NavItem[];
  readonly footer: readonly NavItem[];
  readonly cta: NavItem;
}

export interface ServiceItem {
  readonly id: string;
  readonly slug: string;
  readonly index?: string;
  readonly title: string;
  readonly tagline?: string;
  readonly summary: string;
  readonly category?: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly imagePosition?: string;
  readonly focusAreas?: readonly string[];
  readonly ctaLabel?: string;
  readonly ctaHref?: string;
}

export interface LifeStageItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
}

export interface ProgrammeItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly duration?: string;
}

export interface ExpertItem {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly role: string;
  readonly specialty?: string;
  readonly bio?: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly category?: string;
}
