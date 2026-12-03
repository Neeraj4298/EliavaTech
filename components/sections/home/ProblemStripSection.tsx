"use client";

import * as React from "react";
import {
  SearchX,
  ClipboardList,
  UserMinus,
  MessageCircleQuestion,
  Workflow,
} from "lucide-react";
import { PROBLEM_CARDS, type ProblemCardData } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

const iconMap: Record<
  ProblemCardData["icon"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  SearchX,
  ClipboardList,
  UserMinus,
  MessageCircleQuestion,
  Workflow,
};

/**
 * Section 4.2 #2 - Problem Strip:
 * Five short cards: not found online, manual orders, lost leads,
 * repeated customer questions, inefficient processes. Each has an icon and a one-line promise.
 */
export function ProblemStripSection() {
  return (
    <Section className="border-b border-border/60 bg-surface/40">
      <div className="space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow="Common Business Problems"
          title="Customer problems first. Technology second"
          description="Growing businesses lose time and revenue when enquiries and follow-ups depend on manual work."
        />

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
          {PROBLEM_CARDS.map((card, idx) => {
            const Icon = iconMap[card.icon];
            return (
              <StaggerItem key={card.id} className="h-full">
                <Card
                  variant="default"
                  padding="sm"
                  className="group h-full flex flex-col justify-between gap-6 hover:border-primary/50 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-input border border-border bg-surface-2 text-primary transition-transform duration-200 group-hover:scale-105">
                        <Icon strokeWidth={1.5} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-text-muted tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-text group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-small leading-relaxed text-text-muted">
                    {card.promise}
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

export default ProblemStripSection;
