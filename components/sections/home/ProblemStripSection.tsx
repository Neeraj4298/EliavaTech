"use client";

import * as React from "react";
import Link from "next/link";
import {
  SearchX,
  ClipboardList,
  UserMinus,
  MessageCircleQuestion,
  Workflow,
  ArrowRight,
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
 * repeated customer questions, inefficient processes. Each has an icon, one-line promise,
 * and links directly to the service that solves it.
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
          {PROBLEM_CARDS.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <StaggerItem key={card.id} className="h-full">
                <Link
                  href={card.serviceHref}
                  className="block h-full group rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Card
                    variant="default"
                    padding="sm"
                    className="h-full flex flex-col justify-between gap-5 hover:border-primary/50 hover:-translate-y-0.5"
                  >
                    <div className="space-y-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary transition-transform duration-200 group-hover:scale-105">
                        <Icon strokeWidth={1.5} className="h-5 w-5" />
                      </span>
                      <h3 className="font-heading text-base font-semibold text-text group-hover:text-primary transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-small leading-relaxed text-text-muted">
                        {card.promise}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-mono font-medium text-primary">
                      <span>{card.serviceLabel}</span>
                      <ArrowRight
                        strokeWidth={1.5}
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </div>
                  </Card>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export default ProblemStripSection;
