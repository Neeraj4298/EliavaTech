import type { Metadata } from "next";
import { PRICING_FAQS, PRICING_HEADER } from "@/content/pricing";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { PricingPageClient } from "@/components/sections/PricingPageClient";
import { FAQSection } from "@/components/sections/home/FAQSection";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Founding Client Pricing and Monthly Plans",
  description:
    "Clear launch pricing: websites from ₹9,999, e-commerce from ₹34,999, WhatsApp automation from ₹12,999, custom CRM from ₹49,999, plus monthly care plans.",
  path: "/pricing",
  ogTag: "Founding Client Pricing",
});

export default function PricingPage() {
  const schemas = [
    buildFaqSchema(PRICING_FAQS),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]),
  ];

  return (
    <div className="flex flex-col">
      <JsonLd data={schemas} />

      <PageHero
        eyebrow={PRICING_HEADER.badge}
        title={PRICING_HEADER.title}
        description="Transparent launch rates for websites, WhatsApp automation, custom software, and monthly care plans."
        actions={
          <p className="text-xs text-text-muted">{PRICING_HEADER.disclaimer}</p>
        }
      />

      <Section className="bg-bg">
        <PricingPageClient />
      </Section>

      <FAQSection
        items={PRICING_FAQS}
        eyebrow="Pricing FAQ"
        title="Scope, billing, and third-party costs"
        description="What is included, how payment milestones work, and how changes are handled."
      />
      <CTABandSection />
    </div>
  );
}


