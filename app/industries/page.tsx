import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { IndustriesPageClient } from "@/components/sections/IndustriesPageClient";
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

      <PageHero
        eyebrow="Seven Industry Sectors"
        title="Solution bundles built for how your sector operates"
        description="Select your industry to see the website, booking, and automation workflow we deploy."
        className="!pt-28 !pb-10 pt-28 pb-10"
      />

      <IndustriesPageClient />

      <CTABandSection />
    </div>
  );
}



