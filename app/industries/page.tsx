import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { INDUSTRIES_DATA } from "@/content/industries";
import { Section } from "@/components/layout/Section";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve in India",
  description:
    "Website, booking, WhatsApp automation and CRM bundles for clinics, real estate, restaurants, education, retail, manufacturing and professional services.",
  path: "/industries",
  ogTag: "Seven Industry Sectors",
});

export default function IndustriesPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />
      <Section className="border-b border-border/60">
        <div className="max-w-3xl space-y-5">
          <Reveal>
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
              <p className="font-mono text-xs font-medium text-text-muted">
                Seven Industry Sectors
              </p>
            </div>
          </Reveal>
          <SplitHeading
            text="Solution bundles tailored to how your sector operates"
            as="h1"
            className="text-h1 block"
          />
          <Reveal delay={0.1}>
            <p className="text-body text-text-muted">
              A clinic needs slot booking and appointment reminders. A retail shop needs UPI checkout and GST billing. Explore the bundle built for your industry.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <StaggerItem key={industry.slug} className="h-full">
              <Link href={`/industries/${industry.slug}`} className="block h-full group">
                <TiltCard cursorLabel="View" className="h-full">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-xs text-text-muted">Industry Bundle</p>
                        <span className="font-mono text-xs text-text-muted tabular-nums">0{idx + 1}</span>
                      </div>
                      <h2 className="font-heading text-lg md:text-xl font-semibold text-text group-hover:text-primary transition-colors">
                        {industry.title}
                      </h2>
                      <p className="text-small text-text-muted leading-relaxed">
                        {industry.summary}
                      </p>

                      <div className="pt-2 space-y-2">
                        <p className="font-mono text-xs text-text-muted">Included Bundle:</p>
                        {industry.bundle.map((b) => (
                          <div key={b.item} className="flex items-center gap-2 text-xs text-text">
                            <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-success shrink-0" />
                            <span>{b.item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/60 flex items-center justify-between text-small font-medium text-text group-hover:text-primary transition-colors">
                      <span>View Workflow and Bundle</span>
                      <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <CTABandSection />
    </div>
  );
}

