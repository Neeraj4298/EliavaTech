"use client";

import * as React from "react";
import { type BadgeVariant } from "./Badge";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowVariant?: BadgeVariant;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}

/**
 * Section 6 - SectionHeading:
 * Reusable section header with quiet typographic eyebrow, SplitHeading H2, and description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const cleanTitle =
    title.endsWith(".") && title !== "Building What's Next."
      ? title.slice(0, -1)
      : title;

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end justify-between",
        className
      )}
    >
      <div className={cn("space-y-3", !isCenter && "max-w-2xl")}>
        {eyebrow && (
          <Reveal>
            <div
              className={cn(
                "inline-flex items-center gap-2.5",
                isCenter && "justify-center"
              )}
            >
              <span
                aria-hidden="true"
                className="h-px w-5 bg-primary/70 shrink-0"
              />
              <p className="text-xs font-medium text-text-muted">
                {eyebrow}
              </p>
            </div>
          </Reveal>
        )}
        <SplitHeading
          text={cleanTitle}
          as="h2"
          className="text-h2 block text-balance"
        />
        {description && (
          <Reveal delay={0.06}>
            <p className="text-body text-text-muted max-w-2xl text-pretty">
              {description}
            </p>
          </Reveal>
        )}
      </div>

      {action && (
        <Reveal delay={0.1} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}

export default SectionHeading;
