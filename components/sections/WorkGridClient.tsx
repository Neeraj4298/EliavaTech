"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WORK_PROJECTS } from "@/content/work";
import { WorkConceptPreviewPanel } from "@/components/sections/home/WorkPreviewSection";
import { cn } from "@/lib/utils";

const SERVICE_FILTERS = [
  "All Services",
  "Website Design & Development",
  "Integrations, Chatbots & Automation",
  "Custom Software",
] as const;

const INDUSTRY_FILTERS = [
  "All Industries",
  "Clinics & Healthcare",
  "Retail & D2C Stores",
  "Real Estate",
] as const;

export function WorkGridClient() {
  const [serviceFilter, setServiceFilter] =
    React.useState<string>("All Services");
  const [industryFilter, setIndustryFilter] =
    React.useState<string>("All Industries");

  const filtered = WORK_PROJECTS.filter((project) => {
    const matchService =
      serviceFilter === "All Services" ||
      project.serviceFilter === serviceFilter;
    const matchIndustry =
      industryFilter === "All Industries" ||
      project.industryFilter === industryFilter;
    return matchService && matchIndustry;
  });

  return (
    <div className="space-y-10">
      {/* Compact Inline Segmented Filters (Service + Industry on a single row, wraps on mobile) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by service"
          className="inline-flex flex-wrap items-center gap-1 rounded-card border border-border bg-surface-2/60 p-1"
        >
          {SERVICE_FILTERS.map((f) => {
            const active = serviceFilter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setServiceFilter(f)}
                className={cn(
                  "min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "border-border bg-surface text-text"
                    : "border-transparent bg-transparent text-text-muted hover:text-text"
                )}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Filter by industry"
          className="inline-flex flex-wrap items-center gap-1 rounded-card border border-border bg-surface-2/60 p-1"
        >
          {INDUSTRY_FILTERS.map((f) => {
            const active = industryFilter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setIndustryFilter(f)}
                className={cn(
                  "min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "border-border bg-surface text-text"
                    : "border-transparent bg-transparent text-text-muted hover:text-text"
                )}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Large Alternating Rows with Hairline Separators */}
      {filtered.length === 0 ? (
        <div className="border-y border-border py-12 text-center text-small text-text-muted">
          No concept projects match that combination. Try selecting All Services
          or All Industries.
        </div>
      ) : (
        <div className="border-t border-border divide-y divide-border">
          {filtered.map((project, idx) => {
            const flipOnDesktop = idx % 2 === 1;

            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block py-10 md:py-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-14">
                  {/* Text Column */}
                  <div
                    className={cn(
                      "lg:col-span-6 space-y-4",
                      flipOnDesktop && "lg:order-2"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
                      <span className="font-mono text-text-muted tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-text">
                        {project.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.industryFilter}</span>
                    </div>

                    <h2 className="font-heading text-2xl md:text-3xl font-semibold text-text transition-colors duration-150 group-hover:text-primary">
                      {project.title}
                    </h2>

                    <p className="text-body text-text-muted leading-relaxed">
                      {project.summary}
                    </p>

                    <p className="text-small text-text-muted">
                      {project.tech.join(" · ")}
                    </p>

                    <div className="pt-2 inline-flex items-center gap-1.5 text-small font-medium text-primary">
                      <span>Open concept demo</span>
                      <ArrowRight
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      />
                    </div>
                  </div>

                  {/* Preview Column */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      flipOnDesktop && "lg:order-1"
                    )}
                  >
                    <div className="rounded-card border border-border bg-surface-2/40 p-5 md:p-6 transition-colors duration-200 group-hover:border-primary/40 [&_>div]:mt-0">
                      <WorkConceptPreviewPanel slug={project.slug} />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default WorkGridClient;
