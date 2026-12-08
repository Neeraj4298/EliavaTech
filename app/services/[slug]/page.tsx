import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { SERVICES_DATA } from "@/content/services";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CTABandSection } from "@/components/sections/home/CTABandSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return SERVICES_DATA.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((item) => item.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return buildPageMetadata({
    title: `${service.title} (${service.startingPrice})`,
    description: service.outcome,
    path: `/services/${service.slug}`,
    ogTag: `${service.shortTitle} (${service.startingPrice})`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((item) => item.slug === slug);
  if (!service) notFound();

  const initialTab =
    service.slug === "ecommerce"
      ? "orders"
      : service.slug === "whatsapp-ai-automation"
      ? "appointments"
      : "leads";

  const schemas = [
    buildServiceSchema({
      name: service.title,
      description: service.outcome,
      path: `/services/${service.slug}`,
      startingPrice: service.startingPrice,
    }),
    buildFaqSchema(service.faqs),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];

  return (
    <div className="flex flex-col">
      <JsonLd data={schemas} />

      {/* PageHero with single right-slot visual at lg */}
      <PageHero
        eyebrow={service.title}
        title={service.headline}
        description={service.outcome}
        actions={
          <>
            <Button href="/contact" variant="primary" size="md" withArrow>
              Book a Free Consultation
            </Button>
            <span className="inline-flex h-11 items-center rounded-lg border border-border bg-surface px-3.5 font-mono text-xs font-medium text-text tabular-nums">
              {service.startingPrice}
            </span>
            <Link
              href="/services"
              className="inline-flex h-11 items-center gap-1.5 rounded-lg px-2.5 text-small font-medium text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4"
              />
              <span>All services</span>
            </Link>
          </>
        }
        rightSlot={
          <DashboardPreview
            initialTab={initialTab}
            url={`portal.eliavatech.app/${service.slug}`}
            title={service.shortTitle}
          />
        }
      />

      {/* 1. Who It Is For (bg-bg, 2-col: heading left, plain hairline list right, no card boxes) */}
      <Section className="bg-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who It Is For"
              title="Built for teams ready to replace manual work"
              description={service.priceNote}
            />
          </div>

          <ul className="lg:col-span-7 border-t border-border divide-y divide-border">
            {service.whoItIsFor.map((point, idx) => (
              <li
                key={point}
                className="flex items-start gap-4 py-5 text-body text-text leading-relaxed"
              >
                <span className="pt-1 font-mono text-xs text-text-muted tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 2. What Is Included (bg-surface/40, CheckList in 2 columns, hairline-separated, no per-item boxes) */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="What Is Included"
            title="Everything needed for a complete launch"
            description="Every deliverable is tested on mobile and handed over with full documentation."
          />

          <ul className="grid grid-cols-1 md:grid-cols-2 border-t border-border">
            {service.includedChecklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-border py-5 md:odd:pr-8 md:even:border-l md:even:pl-8"
              >
                <Check
                  aria-hidden="true"
                  strokeWidth={2}
                  className="mt-1 h-4 w-4 shrink-0 text-primary"
                />
                <span className="text-body font-medium text-text leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. Process (bg-bg, 4-step horizontal ledger with a single hairline, number in font-mono, no cards, reveal stagger) */}
      <Section className="bg-bg">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Delivery Process"
            title={`How we deliver ${service.title}`}
            description="Four predictable stages with clear milestones."
          />

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-border divide-y sm:divide-y-0 lg:divide-x divide-border">
            {service.process.map((step) => (
              <StaggerItem
                key={step.step}
                className="py-6 sm:px-4 lg:px-6 first:sm:pl-0 first:lg:pl-0 last:lg:pr-0 space-y-2.5"
              >
                <span className="block font-mono text-xs font-medium text-primary tabular-nums">
                  {step.step}
                </span>
                <h3 className="font-heading text-xl font-semibold text-text">
                  {step.title}
                </h3>
                <p className="text-small text-text-muted leading-relaxed">
                  {step.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      {/* 4. Tech Used (bg-surface/40, inline text list, not badge soup) */}
      <Section className="border-y border-border/60 bg-surface/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-baseline">
          <div className="lg:col-span-5 space-y-2">
            <Eyebrow>Technology Stack</Eyebrow>
            <h2 className="text-h3">
              Core tools used for {service.shortTitle}
            </h2>
          </div>

          <p className="lg:col-span-7 text-body font-medium text-text leading-relaxed">
            {service.techUsed.join(" · ")}
          </p>
        </div>
      </Section>

      {/* 5. Sample Deliverables (bg-bg, 3 columns separated by vertical hairlines, no cards) */}
      <Section className="bg-bg">
        <div className="space-y-10 md:space-y-12">
          <SectionHeading
            eyebrow="Sample Deliverables"
            title="What you will receive"
            description="Tangible systems and documentation you own in your accounts."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-border divide-y md:divide-y-0 md:divide-x divide-border">
            {service.sampleDeliverables.map((d) => (
              <div
                key={d.title}
                className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2"
              >
                <span className="block font-mono text-xs text-text-muted">
                  {d.format}
                </span>
                <h3 className="font-heading text-lg font-semibold text-text">
                  {d.title}
                </h3>
                <p className="text-small text-text-muted leading-relaxed">
                  {d.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. FAQ (bg-surface/40, 2-col like home) */}
      <Section className="border-t border-border/60 bg-surface/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={`Questions on ${service.title}`}
              description="Clear answers on scope, timelines, and ongoing costs."
            />
          </div>
          <div className="lg:col-span-7">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </Section>

      {/* 7. CTABandSection */}
      <CTABandSection />
    </div>
  );
}

