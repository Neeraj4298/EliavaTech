import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { WORK_PROJECTS } from "@/content/work";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { ConceptProjectDemo } from "@/components/sections/ConceptProjectDemo";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return buildPageMetadata({
    title: `${project.title} (${project.label})`,
    description: project.summary,
    path: `/work/${project.slug}`,
    ogTag: `${project.label}: ${project.industryFilter}`,
  });
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow={`${project.label} · ${project.industryFilter}`}
        title={project.title}
        description={project.summary}
        actions={
          <>
            <Button href="/contact" variant="primary" size="md" withArrow>
              Build a Similar System
            </Button>
            <Link
              href="/work"
              className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-small font-medium text-text transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 text-text-muted"
              />
              <span>All concept projects</span>
            </Link>
          </>
        }
      />

      {/* 1. Interactive Demo Stage (Before / Working Demo rhythm) */}
      <Section className="bg-bg">
        <div className="space-y-8 md:space-y-10">
          <SectionHeading
            eyebrow="Concept project"
            title="Compare the manual bottleneck with the working demo"
            description="Hover or tap the stage to switch from the manual process to the interactive demo."
          />

          <ConceptProjectDemo
            demoType={project.demoType}
            demoUrl={project.demoUrl}
          />
        </div>
      </Section>

      {/* 2. Challenge & Solution (Two-column aligned pair separated by a vertical hairline, no red/green labels) */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-border divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="py-8 lg:pr-12 space-y-3">
            <Eyebrow>The Challenge</Eyebrow>
            <h2 className="text-h3">Operational bottleneck</h2>
            <p className="text-body text-text-muted leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="py-8 lg:pl-12 space-y-3">
            <Eyebrow>Our Solution</Eyebrow>
            <h2 className="text-h3">Connected system</h2>
            <p className="text-body text-text-muted leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>
      </Section>

      {/* 3. Features (CheckList) & Capabilities (Plain Hairline List) */}
      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Features as CheckList */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <Eyebrow>Key Features</Eyebrow>
              <h2 className="text-h3">
                What is built into this concept project
              </h2>
            </div>

            <div className="border-t border-border pt-6">
              <CheckList items={project.features} />
            </div>
          </div>

          {/* Right: Capabilities as Plain Numbered List */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <Eyebrow>Capabilities Demonstrated</Eyebrow>
              <h2 className="text-h3">Functional outcomes</h2>
            </div>

            <ul className="border-t border-border divide-y divide-border">
              {project.capabilitiesProven.map((cap, idx) => (
                <li
                  key={cap}
                  className="flex items-start gap-4 py-4 text-body text-text leading-relaxed"
                >
                  <span className="pt-1 font-mono text-xs text-text-muted tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 4. Tech Stack as One Text Line */}
      <Section className="border-t border-border/60 bg-surface/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-baseline">
          <div className="lg:col-span-5 space-y-2">
            <Eyebrow>Technology Stack</Eyebrow>
            <h2 className="text-h3">Core stack used in this build</h2>
          </div>

          <p className="lg:col-span-7 text-body font-medium text-text leading-relaxed">
            {project.tech.join(" · ")}
          </p>
        </div>
      </Section>

      <CTABandSection />
    </div>
  );
}

