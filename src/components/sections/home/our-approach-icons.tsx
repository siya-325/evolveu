interface ApproachIllustrationProps {
  readonly className?: string;
}

/**
 * Custom editorial spot illustrations for the Our Approach section.
 * Shared 80×80 grid, crisp 1.25px charcoal linework, and restrained
 * Light Aqua (#E4F1F2), Evolve Blue (#50A1A5), and Evolve Green (#A4CE3A)
 * accent planes matching EVOLVEU's approved palette.
 */
export function ListenIllustration({ className }: ApproachIllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Offset soft tonal backing bubble */}
      <path
        d="M32 34C32 25.1634 39.1634 18 48 18H56C64.8366 18 72 25.1634 72 34V40C72 48.8366 64.8366 56 56 56H52L44 63V56C37.3726 56 32 50.6274 32 44V34Z"
        fill="var(--color-light-aqua)"
      />
      {/* Back contour */}
      <path
        d="M46 21H55C63.2843 21 70 27.7157 70 36V41C70 49.2843 63.2843 56 55 56H53L46 62V56"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.45"
      />
      {/* Primary foreground conversation vessel */}
      <path
        d="M10 34C10 26.268 16.268 20 24 20H40C47.732 20 54 26.268 54 34V38C54 45.732 47.732 52 40 52H26L17 60V52C13.134 52 10 48.866 10 45V34Z"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Quiet story lines */}
      <line
        x1="21"
        y1="32"
        x2="41"
        y2="32"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="21"
        y1="39.5"
        x2="34"
        y2="39.5"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <circle cx="40.5" cy="39.5" r="2.2" fill="var(--brand-blue)" />
    </svg>
  );
}

export function AssessIllustration({ className }: ApproachIllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Offset tonal folio backplate */}
      <rect
        x="24"
        y="12"
        width="38"
        height="52"
        rx="4"
        fill="var(--color-light-aqua)"
      />
      {/* Primary clinical review sheet */}
      <rect
        x="16"
        y="16"
        width="38"
        height="50"
        rx="4"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
      {/* Folio header bar & quiet notes */}
      <line
        x1="25"
        y1="28"
        x2="44"
        y2="28"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="36"
        x2="40"
        y2="36"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      <line
        x1="25"
        y1="44"
        x2="35"
        y2="44"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Subtle lens overlapping bottom-right */}
      <circle
        cx="51"
        cy="50"
        r="12"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
      <circle
        cx="51"
        cy="50"
        r="8.5"
        fill="var(--color-light-aqua)"
        fillOpacity="0.85"
      />
      <circle cx="51" cy="50" r="2.2" fill="var(--brand-blue)" />
      <line
        x1="59.8"
        y1="58.8"
        x2="66.5"
        y2="65.5"
        stroke="var(--color-charcoal)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PersonaliseIllustration({
  className,
}: ApproachIllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Offset tonal square */}
      <rect
        x="22"
        y="12"
        width="44"
        height="48"
        rx="4"
        fill="var(--color-light-aqua)"
      />
      {/* Tailored calibration card */}
      <rect
        x="14"
        y="18"
        width="48"
        height="46"
        rx="4"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
      {/* Three aligned tuning tracks representing bespoke care */}
      <line
        x1="24"
        y1="31"
        x2="52"
        y2="31"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <circle
        cx="33"
        cy="31"
        r="4"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />

      <line
        x1="24"
        y1="42"
        x2="52"
        y2="42"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <circle
        cx="45"
        cy="42"
        r="4"
        fill="var(--brand-blue)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
      />

      <line
        x1="24"
        y1="53"
        x2="52"
        y2="53"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <circle
        cx="38"
        cy="53"
        r="4"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
    </svg>
  );
}

export function SupportIllustration({ className }: ApproachIllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Calm tonal backing halo */}
      <circle cx="46" cy="36" r="21" fill="var(--color-light-aqua)" />
      {/* Ground hairline */}
      <line
        x1="12"
        y1="62"
        x2="68"
        y2="62"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
      {/* Left primary silhouette */}
      <circle
        cx="30"
        cy="29"
        r="7"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
      <path
        d="M16 61V55C16 47.8203 21.8203 42 29 42H31C38.1797 42 44 47.8203 44 55V61"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Right supportive silhouette */}
      <circle
        cx="52"
        cy="32"
        r="6"
        fill="var(--color-surface-neutral, #fafcfc)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
      />
      <path
        d="M44.5 45.2C46.5 43.8 49.1 43 52 43C58.6274 43 64 48.3726 64 55V61"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Subtle connecting cue between shoulders */}
      <circle cx="42" cy="40" r="2.2" fill="var(--brand-blue)" />
    </svg>
  );
}

export function EvolveIllustration({ className }: ApproachIllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Whisper-soft Evolve Green summit circle */}
      <circle
        cx="52"
        cy="28"
        r="16"
        fill="var(--brand-green)"
        fillOpacity="0.22"
      />
      {/* Horizon baseline */}
      <line
        x1="12"
        y1="61"
        x2="68"
        y2="61"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Expanding calm progression arcs */}
      <path
        d="M16 61C16 49.9543 24.9543 41 36 41"
        stroke="var(--color-charcoal)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M28 61C28 45.536 40.536 33 56 33"
        stroke="var(--color-charcoal)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <path
        d="M16 55C28 53 38 43 52 27"
        stroke="var(--color-charcoal)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Summit node in Evolve Green */}
      <circle
        cx="52.5"
        cy="26.5"
        r="3.6"
        fill="var(--brand-green)"
        stroke="var(--color-charcoal)"
        strokeWidth="1.25"
      />
      {/* Subtle stepping dot */}
      <circle cx="29" cy="48" r="1.9" fill="var(--brand-blue)" />
    </svg>
  );
}
