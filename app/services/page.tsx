import type { Metadata } from "next";
import { SERVICES_PAGE_FAQS } from "@/content/services";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { ServicesIntentSelector } from "@/components/sections/services/ServicesIntentSelector";
import { ServicesCapabilityLedger } from "@/components/sections/services/ServicesCapabilityLedger";
import { ExistingSystemsSection } from "@/components/sections/services/ExistingSystemsSection";
import { ServicesCompareTable } from "@/components/sections/services/ServicesCompareTable";
import { FAQSection } from "@/components/sections/home/FAQSection";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Websites, Software, Integrations, Hosting and Support Services",
  description:
    "Build websites and software, connect WhatsApp and AI chatbots, set up hosting, fix existing systems, or get monthly care.",
  path: "/services",
  ogTag: "Six Ways We Help",
  keywords: [
    "website development company India",
    "custom software development",
    "WhatsApp automation and AI chatbot",
    "website fixes and upgrades",
    "website maintenance plans India",
  ],
});

export default function ServicesPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
    buildFaqSchema(SERVICES_PAGE_FAQS),
  ];

  return (
    <div className="flex flex-col">
      <JsonLd data={schemas} />

      <PageHero
        eyebrow="What we do"
        title="Build it, connect it, launch it, improve it, look after it"
        description="Start something new, improve what you already run, or hand over day-to-day care. We work with your existing tools."
        actions={
          <>
            <Button href="/contact" variant="primary" size="md" withArrow>
              Book a Free Consultation
            </Button>
            <Button
              href="/contact?service=existing-system"
              variant="ghost"
              size="md"
              withArrow
            >
              Send us what you have
            </Button>
          </>
        }
      />

      <ServicesIntentSelector />

      <ServicesCapabilityLedger />

      <ExistingSystemsSection />

      <ServicesCompareTable />

      <FAQSection
        items={SERVICES_PAGE_FAQS}
        eyebrow="Services FAQ"
        title="Common questions before you start"
      />

      <CTABandSection />
    </div>
  );
}


