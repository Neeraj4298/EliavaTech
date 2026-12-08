import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { INDUSTRIES_DATA } from "@/content/industries";
import { WORK_PROJECTS } from "@/content/work";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { LedgerList } from "@/components/ui/LedgerList";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { IndustrySystemDiagram } from "@/components/sections/home/IndustrySystemDiagram";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA.find((item) => item.slug === slug);
  if (!industry) return { title: "Industry Not Found" };
  return buildPageMetadata({
    title: `${industry.title} Digital Solutions`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
    ogTag: `Industry Bundle: ${industry.title}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA.find((item) => item.slug === slug);
  if (!industry) notFound();

  const conceptProject = industry.conceptProjectSlug
    ? WORK_PROJECTS.find((p) => p.slug === industry.conceptProjectSlug)
    : undefined;

  const schemas = [
    buildServiceSchema({
      name: `${industry.title} Digital Bundle`,
      description: industry.summary,
      path: `/industries/${industry.slug}`,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: industry.title, path: `/industries/${industry.slug}` },
    ]),
  ];

  const problemItems = industry.typicalProblems.map((prob, idx) => ({
    id: `problem-${idx}`,
    lead: (
      <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
        {String(idx + 1).padStart(2, "0")}
      </span>
    ),
    title: prob.title,
    description: prob.detail,
  }));

  const deployItems = industry.bundle.map((mod, idx) => ({
    id: `deploy-${idx}`,
    lead: (
      <span className="font-mono text-xs font-medium text-primary tabular-nums">
        {String(idx + 1).padStart(2, "0")}
      </span>
    ),
    title: mod.item,
    description: mod.description,
  }));

  return (
    <div className="flex flex-col">
      <JsonLd data={schemas} />

      <PageHero
        eyebrow={industry.title}
        title={industry.headline}
        description={industry.summary}
        actions={
          <>
            <Button href="/contact" variant="primary" size="md" withArrow>
              Book a Free Consultation
            </Button>
            <Link
              href="/industries"
              className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-small font-medium text-text transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 text-text-muted"
              />
              <span>All industries</span>
            </Link>
          </>
        }
        rightSlot={
          <div className="w-full rounded-card border border-border bg-surface p-5 md:p-7 [&_div]:max-w-none">
            <IndustrySystemDiagram slug={industry.slug} />
          </div>
        }
      />

      {/* 1. Problems -> Solution Two-Column Aligned LedgerList Layout */}
      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
          {/* Left: Typical Problems */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <Eyebrow>Typical Problems</Eyebrow>
              <h2 className="text-h3">
                Bottlenecks in {industry.title}
              </h2>
            </div>

            <LedgerList items={problemItems} className="flex-1" />
          </div>

          {/* Right: What We Deploy */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <Eyebrow>What We Deploy</Eyebrow>
              <h2 className="text-h3">
                Solution bundle for {industry.title}
              </h2>
            </div>

            <LedgerList items={deployItems} className="flex-1" />
          </div>
        </div>
      </Section>

      {/* 2. Workflow: 4 Stages as One Horizontal Timeline with Single Hairline */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Example Workflow"
            title="How enquiries flow from website to WhatsApp to operations"
            description="Every step runs automatically once configured."
          />

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-border divide-y sm:divide-y-0 lg:divide-x divide-border">
            {industry.workflowDiagram.map((node) => (
              <StaggerItem
                key={node.step}
                className="py-6 sm:px-4 lg:px-6 first:sm:pl-0 first:lg:pl-0 last:lg:pr-0 space-y-3"
              >
                <span className="block font-mono text-xs font-medium text-primary tabular-nums">
                  {node.step}
                </span>

                <div className="space-y-1.5">
                  <p className="text-xs text-text-muted leading-snug">
                    {node.trigger}
                  </p>
                  <h3 className="font-heading text-base font-semibold text-text leading-snug">
                    {node.action}
                  </h3>
                  <p className="text-small font-medium text-text leading-snug">
                    {node.outcome}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      {/* 3. Sector-Matched Concept Project OR "Talk to us about your workflow" Block */}
      <Section className="bg-bg">
        {conceptProject ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 border-t border-border pt-10">
            <div className="lg:col-span-8 space-y-3">
              <Eyebrow>Concept project</Eyebrow>
              <h2 className="text-h2">{conceptProject.title}</h2>
              <p className="text-body text-text-muted max-w-2xl">
                {conceptProject.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                href={`/work/${conceptProject.slug}`}
                variant="primary"
                size="md"
                withArrow
              >
                Open Working Concept Demo
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 border-t border-border pt-10">
            <div className="lg:col-span-8 space-y-3">
              <Eyebrow>Custom Sector Workflow</Eyebrow>
              <h2 className="text-h2">Talk to us about your workflow</h2>
              <p className="text-body text-text-muted max-w-2xl">
                We map your exact enquiry, quotation, or onboarding steps and
                agree a clear scope and launch timeline within one business day.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button href="/contact" variant="primary" size="md" withArrow>
                Discuss Your Workflow
              </Button>
            </div>
          </div>
        )}
      </Section>

      <CTABandSection />
    </div>
  );
}

