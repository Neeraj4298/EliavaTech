import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ServicesPinnedStage } from "@/components/sections/services/ServicesPinnedStage";
import { ServiceComparison } from "@/components/sections/services/ServiceComparison";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Websites, E-commerce, WhatsApp and AI Services",
  description:
    "Web development, e-commerce, WhatsApp and AI automation, custom software, and cloud support built for growing Indian businesses.",
  path: "/services",
  ogTag: "Five Integrated Service Lines",
  keywords: [
    "website development company India",
    "ecommerce website development",
    "WhatsApp automation service",
    "custom software development",
  ],
});

export default function ServicesPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="Five Integrated Service Lines"
        title="Websites, automation and custom software built around your business"
        description="Start with a search-ready website or WhatsApp flow, and add e-commerce or custom CRM as you grow."
        actions={
          <Button href="/contact" variant="primary" size="md" withArrow>
            Book a Free Consultation
          </Button>
        }
      />

      {/* Scroll-Pinned Service Sequence */}
      <Section className="bg-bg">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Service Lines"
            title="Scroll through each service to inspect deliverables and solved states"
            description="Every service line connects cleanly with the rest of your stack."
          />

          <ServicesPinnedStage />
        </div>
      </Section>

      {/* Card-Based & Table Service Comparison Section */}
      <ServiceComparison />

      <CTABandSection />
    </div>
  );
}

