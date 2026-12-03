"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONCEPT_PROJECTS } from "@/content/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DeviceMockup } from "@/components/ui/DeviceMockup";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";

/**
 * Section 4.2 #8 — Work Preview:
 * Three concept project cards clearly labelled "Concept project" with device mockups.
 */
export function WorkPreviewSection() {
  return (
    <Section className="border-t border-border/60 bg-surface/40" id="work">
      <div className="space-y-12">
        <SectionHeading
          eyebrow="Concept Projects · Proof of Capability"
          title="Interactive demos built to real-world standards."
          description="Explore three working concept projects: a clinic booking system, a retail e-commerce store and a real estate CRM."
          action={
            <Button href="/work" variant="secondary" size="md" withArrow>
              View All Demos
            </Button>
          }
        />

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CONCEPT_PROJECTS.map((project, index) => (
            <StaggerItem key={project.slug} className="h-full">
              <Link href={project.href} className="block h-full group">
                <TiltCard cursorLabel="View" className="h-full">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="gold" size="sm">
                          Concept project
                        </Badge>
                        <span className="font-mono text-xs text-text-muted">
                          {project.industry}
                        </span>
                      </div>

                      <DeviceMockup
                        type="browser"
                        url={`demo.eliavatech.com/${project.slug}`}
                        title={`0${index + 1}`}
                      >
                        {project.slug === "clinic-booking-system" ? (
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between border-b border-border/70 pb-1.5">
                              <span className="font-heading font-semibold text-text">CarePlus Dental Clinic</span>
                              <span className="font-mono text-[11px] text-success">Slot Open</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <div className="rounded-md border border-border bg-surface px-2.5 py-1.5">
                                <span className="block font-mono text-[10px] text-text-muted">Doctor</span>
                                <span className="font-medium text-text">Dr. A. Rao</span>
                              </div>
                              <div className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1.5">
                                <span className="block font-mono text-[10px] text-primary">Selected</span>
                                <span className="font-mono font-medium text-text tabular-nums">18:15 IST</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-text-muted">
                              <span>WhatsApp reminder (-2h)</span>
                              <span className="text-success">Active</span>
                            </div>
                          </div>
                        ) : project.slug === "retail-store-ecommerce" ? (
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between border-b border-border/70 pb-1.5">
                              <span className="font-heading font-semibold text-text">Indigo Handloom Store</span>
                              <span className="font-mono text-[11px] text-text-muted tabular-nums">HSN 6205</span>
                            </div>
                            <div className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5">
                              <div>
                                <span className="block font-medium text-text">Handloom Kurta · M (x2)</span>
                                <span className="font-mono text-[10px] text-text-muted">12% GST Included</span>
                              </div>
                              <span className="font-mono font-semibold text-text tabular-nums">₹3,358</span>
                            </div>
                            <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-text-muted">
                              <span>Razorpay UPI Verified</span>
                              <span className="text-success">Invoice PDF</span>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between border-b border-border/70 pb-1.5">
                              <span className="font-heading font-semibold text-text">Skyline Realty CRM</span>
                              <span className="font-mono text-[11px] text-primary tabular-nums">#L-104</span>
                            </div>
                            <div className="rounded-md border border-border bg-surface px-2.5 py-1.5 flex items-center justify-between">
                              <div>
                                <span className="block font-medium text-text">3BHK · Whitefield</span>
                                <span className="font-mono text-[10px] text-text-muted">Brochure PDF delivered</span>
                              </div>
                              <span className="rounded-xs bg-success/12 px-1.5 py-0.5 font-mono text-[10px] text-success">
                                Site Visit
                              </span>
                            </div>
                            <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-text-muted">
                              <span>Sat · 11:00 AM IST</span>
                              <span className="text-text">Assigned</span>
                            </div>
                          </div>
                        )}
                      </DeviceMockup>

                      <h3 className="font-heading text-lg md:text-xl font-semibold text-text group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-small text-text-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/60 flex items-center justify-between text-small font-medium text-text group-hover:text-primary transition-colors">
                      <span>Inspect Concept Project</span>
                      <ArrowRight
                        strokeWidth={1.5}
                        className="h-4 w-4 text-text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary"
                      />
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export default WorkPreviewSection;
