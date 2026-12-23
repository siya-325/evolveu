import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

export type ContainerVariant =
  "full" | "wide" | "standard" | "compact" | "reading";

const containerVariantClasses: Record<ContainerVariant, string> = {
  full: "max-w-full px-0",
  wide: "max-w-[calc(var(--container-wide)+(var(--page-gutter-x)*2))] px-[var(--page-gutter-x)]",
  standard:
    "max-w-[calc(var(--container-standard)+(var(--page-gutter-x)*2))] px-[var(--page-gutter-x)]",
  compact:
    "max-w-[calc(var(--container-compact)+(var(--page-gutter-x)*2))] px-[var(--page-gutter-x)]",
  reading:
    "max-w-[calc(var(--container-reading)+(var(--page-gutter-x)*2))] px-[var(--page-gutter-x)]",
};

export type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
  variant?: ContainerVariant;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/**
 * Centred layout container with responsive horizontal gutters.
 *
 * Max widths represent inner content widths; horizontal gutters are added via
 * `calc()` so full-size content matches the approved design specification.
 * The `full` variant renders edge-to-edge without gutters so nested containers
 * never duplicate horizontal padding.
 */
export function Container<T extends ElementType = "div">({
  as,
  variant = "standard",
  className,
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";

  return (
    <Component
      data-slot="container"
      data-variant={variant}
      className={cn(
        "mx-auto w-full",
        containerVariantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
