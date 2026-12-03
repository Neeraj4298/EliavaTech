"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  cursorLabel?: string;
}

/**
 * Architectural interactive card surface:
 * Clean hairline border + subtle elevation step on hover without cursor-chasing glow blobs or 3D tilt wobble.
 */
export function TiltCard({
  children,
  cursorLabel,
  className,
  ...props
}: TiltCardProps) {
  return (
    <div
      data-cursor-label={cursorLabel}
      className={cn(
        "relative h-full overflow-hidden rounded-card border border-border bg-surface p-5 md:p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-text-muted/40 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default TiltCard;
