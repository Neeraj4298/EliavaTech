import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "primary"
  | "gold"
  | "success"
  | "danger"
  | "outline";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-surface-2 text-text-muted border-border",
  primary: "bg-primary/10 text-primary border-primary/25",
  gold: "bg-gold/12 text-[var(--gold-text)] border-gold/30",
  success: "bg-success/10 text-[var(--success-text)] border-success/25",
  danger: "bg-danger/10 text-danger border-danger/25",
  outline: "bg-transparent text-text-muted border-border",
};

const dotClasses: Record<BadgeVariant, string> = {
  default: "bg-text-muted",
  primary: "bg-primary",
  gold: "bg-gold",
  success: "bg-success",
  danger: "bg-danger",
  outline: "bg-text-muted",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2 py-1 text-[11px] gap-1.5 md:px-2.5 md:py-1 md:text-xs",
  md: "px-2.5 py-1 text-xs gap-1.5 md:px-3 md:py-1.5 md:text-xs",
};

/**
 * Section 6 Primitive — Badge
 * - Structured 6px architectural tag radius with tabular numbers
 */
export function Badge({
  variant = "default",
  size = "sm",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md border font-mono font-medium leading-none tabular-nums select-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotClasses[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export default Badge;
