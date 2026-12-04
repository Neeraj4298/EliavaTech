"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WORK_PROJECTS } from "@/content/work";
import { WorkConceptPreviewPanel } from "@/components/sections/home/WorkPreviewSection";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

const SERVICE_FILTERS = [
  "All Services",
  "WhatsApp & AI Automation",
  "E-commerce",
  "Custom Software",
] as const;

const INDUSTRY_FILTERS = [
  "All Industries",
  "Clinics & Healthcare",
  "Retail & D2C Stores",
  "Real Estate",
] as const;

/**
 * Section 4.5 - Filterable Work Grid by Service and Industry:
 * Cards open a concept project page. Every card is clearly labelled "Concept project".
 */
export function WorkGridClient() {
  const [serviceFilter, setServiceFilter] = React.useState<string>("All Services");
  const [industryFilter, setIndustryFilter] = React.useState<string>("All Industries");

  const filtered = WORK_PROJECTS.filter((project) => {
    const matchService =
      serviceFilter === "All Services" || project.serviceFilter === serviceFilter;
    const matchIndustry =
      industryFilter === "All Industries" || project.industryFilter === industryFilter;
    return matchService && matchIndustry;
  });

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="rounded-card border border-border bg-surface p-4 md:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-text-muted mr-2">
            Service:
          </span>
          {SERVICE_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={serviceFilter === f}
              onClick={() => setServiceFilter(f)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                serviceFilter === f
                  ? "border-border bg-surface-2 text-text font-semibold"
                  : "border-transparent bg-transparent text-text-muted hover:text-text"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/60">
          <span className="text-xs font-medium text-text-muted mr-2">
            Industry:
          </span>
          {INDUSTRY_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={industryFilter === f}
              onClick={() => setIndustryFilter(f)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                industryFilter === f
                  ? "border-border bg-surface-2 text-text font-semibold"
                  : "border-transparent bg-transparent text-text-muted hover:text-text"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Concept Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="block h-full group rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <TiltCard className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs font-medium text-text-muted">
                  {project.label}
                </span>
                <span className="text-xs text-text-muted">
                  {project.industryFilter}
                </span>
              </div>

              <WorkConceptPreviewPanel slug={project.slug} />

              <h3 className="mt-5 font-heading text-xl font-semibold text-text group-hover:text-primary transition-colors text-balance">
                {project.title}
              </h3>

              <p className="mt-2 flex-1 min-h-[4.5rem] text-small text-text-muted leading-relaxed text-pretty">
                {project.summary}
              </p>

              <div className="mt-6 border-t border-border/60 pt-4 flex items-center justify-between text-small font-medium text-primary group-hover:text-primary-hover transition-colors">
                <span>View concept demo</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </TiltCard>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default WorkGridClient;
