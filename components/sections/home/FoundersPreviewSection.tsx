"use client";

import * as React from "react";
import { FOUNDERS } from "@/content/founders";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

/**
 * Section 4.2 #9 & Section 4.7 - Founders Preview:
 * Three neutral illustrated founder avatars with their roles and link to About.
 */
export function FoundersPreviewSection() {
  return (
    <Section className="cv-auto [--cv-height:1008px] md:[--cv-height:830px] lg:[--cv-height:720px]">
      <div className="space-y-14 md:space-y-16">
        <SectionHeading
          eyebrow="Founding Team"
          title="Led directly by three co-founders"
          description="Every project is planned, designed, and engineered directly by the founders."
          action={
            <Button href="/about" variant="secondary" size="md" withArrow>
              About EliavaTech
            </Button>
          }
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {FOUNDERS.map((founder, idx) => (
            <StaggerItem key={founder.id} className="h-full">
              <Card
                variant="default"
                className="group h-full flex flex-col justify-between gap-5 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      aria-label={`${founder.name} monogram`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface-2 text-small font-semibold text-primary transition-transform duration-200 group-hover:scale-105"
                    >
                      {founder.initials}
                    </div>
                    <Badge variant={founder.accent} size="sm">
                      {founder.focus}
                    </Badge>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xl font-semibold text-text group-hover:text-primary transition-colors">
                        {founder.name}
                      </h3>
                      <span className="text-xs text-text-muted tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-primary mt-0.5">
                      {founder.role}
                    </p>
                  </div>

                  <p className="text-small text-text-muted leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export default FoundersPreviewSection;
