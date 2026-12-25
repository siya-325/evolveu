import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * EVOLVEU Button UI Primitive
 *
 * Follows Pure Editorial Minimalism:
 * - Full pill shape (`rounded-full`) for primary/secondary/outline/icon actions
 * - Restrained colour palette (Deep Teal primary, Soft Aqua secondary, accessible borders)
 * - Comfortable 44px default touch target (`h-11`), Figtree 15px (`text-[length:var(--font-size-button)]`)
 * - Clear 2px Deep Teal `:focus-visible` indicator and semantic disabled states
 * - Light-mode only, zero heavy shadows or decorative gradients
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-body font-medium whitespace-nowrap transition-colors duration-200 select-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-primary text-primary-foreground hover:bg-deep-teal-hover active:bg-dark-forest disabled:bg-disabled-surface disabled:text-disabled-text aria-disabled:bg-disabled-surface aria-disabled:text-disabled-text",
        secondary:
          "rounded-full border border-border bg-secondary text-secondary-foreground hover:border-soft-border hover:bg-light-aqua active:bg-light-aqua/80 disabled:border-border disabled:bg-disabled-surface disabled:text-disabled-text aria-disabled:border-border aria-disabled:bg-disabled-surface aria-disabled:text-disabled-text",
        outline:
          "rounded-full border border-interactive-border bg-transparent text-dark-forest hover:border-deep-teal hover:bg-surface-aqua hover:text-deep-teal active:bg-light-aqua/60 disabled:border-border disabled:bg-disabled-surface disabled:text-disabled-text aria-disabled:border-border aria-disabled:bg-disabled-surface aria-disabled:text-disabled-text",
        ghost:
          "rounded-full bg-transparent text-dark-forest hover:bg-surface-aqua hover:text-deep-teal active:bg-light-aqua/60 disabled:bg-transparent disabled:text-disabled-text aria-disabled:bg-transparent aria-disabled:text-disabled-text",
        link: "rounded-xs bg-transparent px-0 text-deep-teal underline decoration-deep-teal/40 underline-offset-4 hover:text-deep-teal-hover hover:decoration-deep-teal-hover active:text-dark-forest disabled:text-disabled-text disabled:no-underline aria-disabled:text-disabled-text aria-disabled:no-underline",
        destructive:
          "rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80 focus-visible:outline-destructive disabled:bg-disabled-surface disabled:text-disabled-text aria-disabled:bg-disabled-surface aria-disabled:text-disabled-text",
      },
      size: {
        sm: "h-9 px-4 text-sm has-[>svg]:px-3.5",
        default:
          "h-11 px-6 text-[length:var(--font-size-button)] has-[>svg]:px-5",
        lg: "h-13 px-8 text-[length:var(--font-size-button)] has-[>svg]:px-7 [&_svg:not([class*='size-'])]:size-5",
        "icon-sm": "size-9 p-0 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-11 p-0 [&_svg:not([class*='size-'])]:size-5",
        "icon-lg": "size-13 p-0 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        size: ["sm", "default", "lg"],
        class: "h-auto px-0 py-1",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
