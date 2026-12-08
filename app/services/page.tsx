import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA, SERVICES_COMPARISON_STRIP } from "@/content/services";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { TabStage, type TabStageItem } from "@/components/ui/TabStage";
import { Reveal } from "@/components/motion/Reveal";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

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

  const stageItems: TabStageItem[] = SERVICES_DATA.map((service) => {
    const initialTab =
      service.slug === "ecommerce"
        ? "orders"
        : service.slug === "whatsapp-ai-automation"
        ? "appointments"
        : "leads";

    return {
      id: service.slug,
      label: service.title,
      summary: service.outcome,
      action: (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-mono text-xs font-medium text-text-muted tabular-nums">
            {service.startingPrice}
          </span>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            <span>View scope</span>
            <ArrowRight
              strokeWidth={1.75}
              aria-hidden="true"
              className="h-3.5 w-3.5"
            />
          </Link>
        </div>
      ),
      stage: (
        <Reveal
          key={service.slug}
          duration={0.45}
          yOffset={0}
          className="flex h-full flex-col justify-between gap-6"
        >
          <DashboardPreview
            key={`preview-${service.slug}`}
            initialTab={initialTab}
            url={`portal.eliavatech.app/${service.slug}`}
            title={service.shortTitle}
          />

          <div className="space-y-4 border-t border-border pt-5">
            <CheckList
              items={service.includedChecklist.slice(0, 3)}
              size="sm"
            />

            <div className="flex items-center justify-between pt-1">
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {service.startingPrice}
              </span>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                <span>View scope</span>
                <ArrowRight
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      ),
    };
  });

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

      {/* Interactive Service TabStage */}
      <Section className="bg-bg">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Service Lines"
            title="Select a service to inspect deliverables and live preview"
            description="Every service line connects cleanly with the rest of your stack."
          />

          <TabStage
            ariaLabel="EliavaTech service lines"
            orientation="vertical"
            items={stageItems}
          />
        </div>
      </Section>

      {/* Hairline Ledger Comparison (sticky first column on mobile horizontal scroll) */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Service Comparison"
            title="Compare outcomes, timelines and starting investment"
            description="Transparent launch scopes so you can start with what matters first."
          />

          <div
            tabIndex={0}
            role="region"
            aria-label="Service comparison ledger"
            className="overflow-x-auto border-t border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border text-xs text-text-muted">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-48 bg-bg/95 py-4 pr-6 font-medium text-text-muted backdrop-blur-xs"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-heading text-small font-semibold text-text"
                  >
                    Websites
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-heading text-small font-semibold text-text"
                  >
                    E-commerce
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-heading text-small font-semibold text-text"
                  >
                    WhatsApp &amp; AI
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-heading text-small font-semibold text-text"
                  >
                    Custom Software
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-heading text-small font-semibold text-text"
                  >
                    Cloud &amp; Care
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SERVICES_COMPARISON_STRIP.map((row) => {
                  const isPriceRow = row.feature === "Starting Investment";
                  const cellClass = cn(
                    "px-4 py-6 align-top",
                    isPriceRow
                      ? "font-mono text-xs font-medium text-text tabular-nums"
                      : "text-small text-text-muted leading-relaxed"
                  );

                  return (
                    <tr
                      key={row.feature}
                      className="transition-colors duration-200 hover:bg-surface-2/50"
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-bg/95 py-6 pr-6 align-top font-heading text-base font-semibold text-text backdrop-blur-xs"
                      >
                        {row.feature}
                      </th>
                      <td className={cellClass}>{row.web}</td>
                      <td className={cellClass}>{row.ecommerce}</td>
                      <td className={cellClass}>{row.automation}</td>
                      <td className={cellClass}>{row.software}</td>
                      <td className={cellClass}>{row.cloud}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <CTABandSection />
    </div>
  );
}

