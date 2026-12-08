"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  align?: "left" | "center";
}

/**
 * Shared Eyebrow Primitive:
 * 1px primary rule (h-px w-5 bg-primary/70) + text-xs font-medium text-text-muted label.
 */
export function Eyebrow({
  children,
  align = "left",
  className,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5",
        align === "center" && "justify-center",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="h-px w-5 shrink-0 bg-primary/70"
      />
      <p className="text-xs font-medium text-text-muted">{children}</p>
    </div>
  );
}

export default Eyebrow;
