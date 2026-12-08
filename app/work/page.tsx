import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { WorkGridClient } from "@/components/sections/WorkGridClient";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Work & Concept Projects",
  description:
    "Filterable showcase of EliavaTech concept projects across clinic booking, retail e-commerce, and real estate CRM.",
  path: "/work",
  ogTag: "Concept Projects",
});

export default function WorkPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="Concept Projects"
        title="Working demos built to real-world standards"
        description="Three interactive builds showing how our websites, booking flows, online stores, and CRM dashboards operate."
        actions={
          <p className="text-xs text-text-muted">
            Note: Every project below is a reference{" "}
            <strong className="font-medium text-text">Concept project</strong>{" "}
            built to demonstrate our engineering and workflows, not published
            client work.
          </p>
        }
      />

      <Section className="bg-bg">
        <WorkGridClient />
      </Section>

      <CTABandSection />
    </div>
  );
}


