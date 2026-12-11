"use client";

import * as React from "react";
import Link from "next/link";
import {
  Globe,
  Boxes,
  Plug,
  Server,
  Wrench,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";
import { SERVICE_ITEMS, type ServiceNavItem } from "@/content/navigation";
import { TECH_CAPABILITIES } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

const iconMap: Record<
  ServiceNavItem["icon"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Globe,
  Boxes,
  Plug,
  Server,
  Wrench,
  LifeBuoy,
};

export function ServicesOverviewSection() {
  return (
    <Section
      id="services"
      className="cv-auto [--cv-height:1981px] md:[--cv-height:1839px] lg:[--cv-height:1317px]"
    >
      <div className="space-y-14 md:space-y-16">
        <SectionHeading
          eyebrow="Six Ways We Help"
          title="Everything you need to build, improve and look after your systems"
          description="Start something new, connect your tools, or hand over fixes and monthly care for what you already run."
          action={
            <Button href="/services" variant="secondary" size="md" withArrow>
              Compare All Services
            </Button>
          }
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-6 lg:gap-8">
          {SERVICE_ITEMS.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <StaggerItem key={service.slug} className="h-full">
                <Link
                  href={service.href}
                  className="block h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-card"
                >
                  <Card
                    variant="default"
                    padding="lg"
                    className="h-full transition-colors duration-200 group-hover:border-primary/40"
                  >
                    <div className="flex h-full flex-col justify-between gap-8">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/12 text-primary">
                            <Icon strokeWidth={1.5} className="h-5 w-5" />
                          </span>
                          <span className="inline-flex items-center rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs font-medium text-text-muted tabular-nums">
                            {service.startingPrice}
                          </span>
                        </div>
                        <h3 className="font-heading text-lg md:text-2xl font-semibold text-text group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-small text-text-muted leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/60 flex items-center justify-between text-small font-medium text-primary">
                        <span>Explore {service.shortTitle}</span>
                        <ArrowRight
                          strokeWidth={1.5}
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5"
                        />
                      </div>
                    </div>
                  </Card>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Core stack */}
        <div className="border-t border-border/60 pt-8 space-y-5">
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
              Core stack
            </p>
          </div>

          <div
            className="stack-marquee overflow-hidden"
            aria-label="Core technology stack"
          >
            <ul className="stack-track">
              {[...TECH_CAPABILITIES, ...TECH_CAPABILITIES].map((tech, i) => (
                <li
                  key={`${tech.name}-${i}`}
                  aria-hidden={i >= TECH_CAPABILITIES.length ? "true" : undefined}
                  className="flex shrink-0 items-baseline gap-2.5 border-r border-border/60 px-8"
                >
                  <span className="font-heading text-base font-semibold text-text">
                    {tech.name}
                  </span>
                  <span className="text-xs text-text-muted">
                    {tech.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ServicesOverviewSection;
