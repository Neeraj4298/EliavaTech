"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONCEPT_PROJECTS } from "@/content/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

export function WorkConceptPreviewPanel({ slug }: { slug: string }) {
  if (slug === "clinic-booking-system") {
    return (
      <div className="mt-4 flex h-[176px] flex-col justify-between rounded-lg bg-surface-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-small font-medium text-text">
            CarePlus Dental Clinic
          </span>
          <span className="text-xs font-medium text-success">Slot Open</span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg bg-surface px-3 py-2">
          <span className="text-xs font-medium text-text">
            Dr. A. Rao · General
          </span>
          <span className="font-mono text-xs font-medium text-primary tabular-nums">
            18:15 IST
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-text-muted">
            WhatsApp reminder (-2h)
          </span>
          <span className="text-xs font-medium text-text">Active</span>
        </div>
      </div>
    );
  }

  if (slug === "retail-store-ecommerce") {
    return (
      <div className="mt-4 flex h-[176px] flex-col justify-between rounded-lg bg-surface-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-small font-medium text-text">
            Indigo Handloom Store
          </span>
          <span className="font-mono text-xs text-text-muted tabular-nums">
            HSN 6205
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg bg-surface px-3 py-2">
          <span className="text-xs font-medium text-text">
            Handloom Kurta, M (x2)
          </span>
          <span className="font-mono text-xs font-semibold text-text tabular-nums">
            ₹3,358
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-text-muted">
            Razorpay UPI · 12% GST
          </span>
          <span className="text-xs font-medium text-text">Invoice PDF</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 flex h-[176px] flex-col justify-between rounded-lg bg-surface-2 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-small font-medium text-text">
          Skyline Realty CRM
        </span>
        <span className="font-mono text-xs font-medium text-primary tabular-nums">
          #L-104
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-surface px-3 py-2">
        <span className="text-xs font-medium text-text">
          3BHK, Whitefield
        </span>
        <span className="text-xs font-medium text-success">Site Visit</span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-text-muted">
          Brochure PDF delivered
        </span>
        <span className="text-xs font-medium text-text">Assigned</span>
      </div>
    </div>
  );
}

export function WorkPreviewSection() {
  return (
    <Section className="cv-auto [--cv-height:1638px] md:[--cv-height:1930px] lg:[--cv-height:927px] border-t border-border/60 bg-surface/40" id="work">
      <div className="space-y-14 md:space-y-16">
        <SectionHeading
          eyebrow="Concept Projects"
          title="Interactive demos built to real-world standards"
          description="Explore three working concept projects across healthcare, retail, and real estate."
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            >
              <span>View all demos</span>
              <ArrowRight strokeWidth={1.5} className="h-4 w-4 shrink-0" />
            </Link>
          }
        />

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {CONCEPT_PROJECTS.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <Link
                href={project.href}
                className="block h-full group rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Card
                  variant="default"
                  padding="md"
                  className="flex h-full flex-col transition-colors duration-200 group-hover:border-primary/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs font-medium text-text-muted">
                      Concept project
                    </span>
                    <span className="text-xs text-text-muted">
                      {project.industry}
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
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export default WorkPreviewSection;
