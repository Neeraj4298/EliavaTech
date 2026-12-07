"use client";

import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { WHY_ELIAVA_STATS } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StatCounter } from "@/components/ui/StatCounter";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

/**
 * Section 4.2 #7 - Why EliavaTech:
 * Four value points with animated counters for real numeric metrics
 * (5 service lines, 24h response time, 2-week typical launch) and a clear ownership guarantee.
 */
export function WhyEliavaSection() {
  return (
    <Section>
      <div className="space-y-14 md:space-y-16">
        <SectionHeading
          eyebrow="Why EliavaTech"
          title="A dependable technology partner for growing businesses"
          description="Honest commitments, direct founder access, and software built to last."
        />

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {WHY_ELIAVA_STATS.map((stat) => {
            const isOwnershipClaim = stat.id === "transparent-scope";
            return (
              <StaggerItem key={stat.id} className="h-full">
                <Card
                  variant="default"
                  className="h-full flex flex-col justify-between gap-6 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    {isOwnershipClaim ? (
                      <div className="flex items-center gap-2.5 h-10 md:h-12 text-primary">
                        <ShieldCheck strokeWidth={1.6} className="h-8 w-8 shrink-0" />
                        <span className="font-mono text-small font-semibold uppercase tracking-[0.06em]">
                          Full Ownership
                        </span>
                      </div>
                    ) : (
                      <div className="font-heading text-4xl md:text-5xl font-semibold tabular-nums text-primary">
                        <StatCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                    )}
                    <h3 className="font-heading text-lg font-semibold text-text">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="text-small text-text-muted leading-relaxed">
                    {stat.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export default WhyEliavaSection;
