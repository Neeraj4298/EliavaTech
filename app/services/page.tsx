import type { Metadata } from "next";
import Link from "next/link";
import { Globe, ShoppingBag, MessageSquareCode, Boxes, CloudCog, ArrowRight, Check } from "lucide-react";
import { SERVICES_DATA, SERVICES_COMPARISON_STRIP, type ServiceDetailData } from "@/content/services";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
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

const iconMap: Record<ServiceDetailData["icon"], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Globe,
  ShoppingBag,
  MessageSquareCode,
  Boxes,
  CloudCog,
};

export default function ServicesPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumb} />
      <Section className="border-b border-border/60">
        <div className="max-w-3xl space-y-5">
          <Reveal>
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-5 bg-primary/70 shrink-0" />
              <p className="font-mono text-xs font-medium text-text-muted">
                Five Integrated Service Lines
              </p>
            </div>
          </Reveal>
          <SplitHeading text="Websites, automation and custom software built around your business" as="h1" className="text-h1 block" />
          <Reveal delay={0.1}>
            <p className="text-body text-text-muted">
              Start with a search-ready website or WhatsApp booking flow, and connect e-commerce or custom CRM modules as your operations expand.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <StaggerItem key={s.slug} className="h-full">
                <Link href={`/services/${s.slug}`} className="block h-full group">
                  <TiltCard cursorLabel="View" className="h-full">
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-input border border-border bg-surface-2 text-text-muted transition-colors group-hover:border-primary/30 group-hover:text-primary">
                            <Icon strokeWidth={1.5} className="h-4 w-4" />
                          </span>
                          <Badge variant="default" size="sm">{s.startingPrice}</Badge>
                        </div>
                        <h2 className="font-heading text-lg md:text-xl font-semibold text-text group-hover:text-primary transition-colors">{s.title}</h2>
                        <p className="text-small text-text-muted">{s.outcome}</p>
                        <ul className="space-y-1.5 pt-1">
                          {s.includedChecklist.slice(0, 4).map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-text-muted">
                              <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-4 border-t border-border/60 flex items-center justify-between text-small font-medium text-text group-hover:text-primary transition-colors">
                        <span>View {s.shortTitle} Scope</span>
                        <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Section>

      <Section className="border-y border-border/60 bg-surface/40">
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Service Comparison"
            title="Compare outcomes, timelines and starting investment"
          />
          <div
            tabIndex={0}
            role="region"
            aria-label="Service comparison table (scrollable)"
            className="overflow-x-auto rounded-card border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface-2/80 text-xs font-mono text-text-muted">
                  <th scope="col" className="p-4 font-medium">Dimension</th>
                  <th scope="col" className="p-4 font-medium">Web Dev</th>
                  <th scope="col" className="p-4 font-medium">E-commerce</th>
                  <th scope="col" className="p-4 font-medium">WhatsApp &amp; AI</th>
                  <th scope="col" className="p-4 font-medium">Custom Software</th>
                  <th scope="col" className="p-4 font-medium">Cloud &amp; Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-small">
                {SERVICES_COMPARISON_STRIP.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-surface-2/40">
                    <th scope="row" className="p-4 font-heading font-semibold text-text">{row.feature}</th>
                    <td className="p-4 text-text-muted tabular-nums">{row.web}</td>
                    <td className="p-4 text-text-muted tabular-nums">{row.ecommerce}</td>
                    <td className="p-4 text-text-muted tabular-nums">{row.automation}</td>
                    <td className="p-4 text-text-muted tabular-nums">{row.software}</td>
                    <td className="p-4 text-text-muted tabular-nums">{row.cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DashboardPreview />
        </div>
      </Section>

      <CTABandSection />
    </div>
  );
}

