import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES_DATA } from "@/content/industries";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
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
        actions={
          <Button href="/contact" variant="primary" size="md" withArrow>
            Book a Free Consultation
          </Button>
        }
      />

      {/* 7-Row Hairline Industry Ledger */}
      <Section className="bg-bg">
        <StaggerGroup className="border-t border-border divide-y divide-border">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <StaggerItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 items-baseline gap-3 lg:gap-8 py-7 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                {/* Cols 1-4: Index Number + Sector Title */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-text transition-colors duration-150 group-hover:text-primary">
                    {industry.title}
                  </h2>
                </div>

                {/* Cols 5-8: One-Line Summary */}
                <p className="lg:col-span-4 text-small text-text-muted leading-relaxed">
                  {industry.summary}
                </p>

                {/* Cols 9-12: Three Bundle Items Separated by " · " + Arrow */}
                <div className="lg:col-span-4 flex items-baseline justify-between gap-4">
                  <span className="text-small font-medium text-text leading-relaxed">
                    {industry.bundle.map((b) => b.item).join(" · ")}
                  </span>
                  <ArrowRight
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <CTABandSection />
    </div>
  );
}


