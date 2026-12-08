"use client";

import * as React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { FOUNDERS, type FounderAccent } from "@/content/founders";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";

const AVATAR_ACCENT_CLASSES: Record<FounderAccent, string> = {
  gold: "bg-gold/12 text-[var(--gold-text)] ring-gold/30",
  primary: "bg-primary/10 text-primary ring-primary/30",
  success: "bg-success/10 text-[var(--success-text)] ring-success/30",
};

const AVATAR_RING_CLASSES: Record<FounderAccent, string> = {
  gold: "ring-gold/30",
  primary: "ring-primary/30",
  success: "ring-success/30",
};

const FOUNDER_PROMISES = [
  "Reply within one business day",
  "You own your code, domain and data",
  "Clear scope and price before we start",
] as const;

/**
 * Section 4.2 #9 & Section 4.7 - Founders Preview:
 * Responsibility-first founder cards with 64px accented avatars and a 3-point promise strip.
 */
export function FoundersPreviewSection() {
  return (
    <Section className="cv-auto [--cv-height:1008px] md:[--cv-height:830px] lg:[--cv-height:720px]">
      <div className="space-y-10 md:space-y-12">
        <SectionHeading
          eyebrow="Founding Team"
          title="Led directly by three co-founders"
          description="You work with the people who plan, design and build your project."
          action={
            <Button href="/about" variant="secondary" size="md" withArrow>
              About EliavaTech
            </Button>
          }
        />

        <div>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((founder) => (
              <StaggerItem key={founder.id} className="h-full">
                <Card
                  variant="default"
                  padding="lg"
                  className="h-full flex flex-col gap-6 p-6 md:p-10 transition-all duration-250 hover:border-primary/50 hover:-translate-y-0.5"
                >
                  {founder.photo ? (
                    <Image
                      src={founder.photo}
                      alt={founder.name}
                      width={64}
                      height={64}
                      className={cn(
                        "h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-offset-2 ring-offset-surface",
                        AVATAR_RING_CLASSES[founder.accent]
                      )}
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-heading text-lg font-semibold ring-2 ring-offset-2 ring-offset-surface",
                        AVATAR_ACCENT_CLASSES[founder.accent]
                      )}
                    >
                      {founder.initials}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <h3 className="font-heading text-xl font-semibold text-text text-balance">
                      {founder.focus}
                      <span className="sr-only">
                        , {founder.name}, {founder.role}
                      </span>
                    </h3>
                    <p className="text-small text-text-muted">
                      <span className="font-medium text-text">
                        {founder.name}
                      </span>{" "}
                      · {founder.role}
                    </p>
                  </div>

                  <p className="text-small text-text-muted leading-relaxed">
                    {founder.youllWorkWith}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Promise Strip */}
          <div className="mt-10 rounded-card border border-border bg-surface-2/50 px-6 py-5">
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {FOUNDER_PROMISES.map((promise) => (
                <li
                  key={promise}
                  className="flex items-center gap-2.5 text-small font-medium text-text"
                >
                  <Check
                    strokeWidth={2}
                    className="h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default FoundersPreviewSection;
