import * as React from "react";
import { SUPPORTED_EXISTING_STACKS_NOTE } from "@/content/services";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LedgerList, type LedgerListItem } from "@/components/ui/LedgerList";

const EXISTING_SYSTEM_STEPS: readonly LedgerListItem[] = [
  {
    id: "step-01",
    lead: (
      <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
        01
      </span>
    ),
    title: "Tell us what is wrong or missing",
    description:
      "Share your live link, what is failing or slow, and what you need the system to do next.",
  },
  {
    id: "step-02",
    lead: (
      <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
        02
      </span>
    ),
    title: "We review the site or software",
    description:
      "We inspect the codebase, hosting, forms and performance to find the real cause before quoting.",
  },
  {
    id: "step-03",
    lead: (
      <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
        03
      </span>
    ),
    title: "Written findings and a fixed-scope plan",
    description:
      "You receive a plain-language summary of what needs fixing, a clear timeline and an agreed price.",
  },
  {
    id: "step-04",
    lead: (
      <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
        04
      </span>
    ),
    title: "Fix and upgrade first, optional monthly care after",
    description:
      "We deliver the approved fixes on a staging branch first, with optional monthly support once stable.",
  },
];

const EXISTING_WORK_AREAS = [
  "Bug fixes",
  "Security and dependency updates",
  "Speed and mobile fixes",
  "New features",
  "Integrations and chatbots",
  "Hosting moves",
] as const;

export function ExistingSystemsSection() {
  return (
    <Section className="bg-bg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Existing Websites and Software"
            title="We start with a review, not a rebuild"
            description="Share what you run today and what is going wrong. You get written findings and a fixed scope before any work begins."
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <LedgerList items={EXISTING_SYSTEM_STEPS} />

          <div className="space-y-2 pt-2">
            <p className="text-small text-text leading-relaxed">
              <span className="font-medium text-text">
                What we can take on:
              </span>{" "}
              <span className="text-text-muted">
                {EXISTING_WORK_AREAS.join(" · ")}
              </span>
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              {SUPPORTED_EXISTING_STACKS_NOTE}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ExistingSystemsSection;
