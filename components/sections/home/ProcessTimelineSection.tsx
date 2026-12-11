import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

/**
 * How We Work (ProcessTimeline):
 * Clean 4-step delivery grid rendered without downloading GSAP or ScrollTrigger.
 */
export function ProcessTimelineSection() {
  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow="How We Work"
          title="Four clear steps from problem to launch"
          description="No endless meetings or vague timelines. Every project follows four predictable stages."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PROCESS_STEPS.map((item) => (
            <Card
              key={item.step}
              variant="default"
              className="flex flex-col justify-between gap-8 transition-colors duration-200 hover:border-primary/40"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tabular-nums text-primary">
                    Step {item.step}
                  </span>
                  <CheckCircle2
                    strokeWidth={1.5}
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-xl font-semibold text-text">
                  {item.title}
                </h3>
                <p className="text-small text-text-muted leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3.5 border-t border-border/60">
                <p className="text-xs font-medium text-primary">
                  {item.deliverable}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default ProcessTimelineSection;

