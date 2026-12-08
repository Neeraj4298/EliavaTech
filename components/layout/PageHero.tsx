"use client";

import * as React from "react";
import { Section } from "./Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export interface PageHeroProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow: string;
  title: string;
  /** One-sentence description (max 20 words). */
  description: string;
  actions?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

/**
 * Shared PageHero Primitive:
 * Consistent inner-page hero with border-b border-border/60, Eyebrow, h1 (text-h1),
 * one-sentence description (max 20 words), optional actions, and optional right-side slot.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  rightSlot,
  className,
  ...props
}: PageHeroProps) {
  return (
    <Section
      className={cn(
        "border-b border-border/60 bg-bg py-12 md:py-20",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "grid grid-cols-1 gap-10 lg:gap-16 items-end",
          rightSlot ? "lg:grid-cols-12" : "max-w-3xl"
        )}
      >
        <div
          className={cn(
            "space-y-5",
            rightSlot ? "lg:col-span-7" : "w-full"
          )}
        >
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>

          <SplitHeading
            text={title}
            as="h1"
            className="text-h1 block text-balance"
          />

          <Reveal delay={0.06}>
            <p className="text-body text-text-muted max-w-2xl leading-relaxed text-pretty">
              {description}
            </p>
          </Reveal>

          {actions && (
            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {actions}
              </div>
            </Reveal>
          )}
        </div>

        {rightSlot && (
          <Reveal delay={0.12} className="lg:col-span-5">
            {rightSlot}
          </Reveal>
        )}
      </div>
    </Section>
  );
}

export default PageHero;
