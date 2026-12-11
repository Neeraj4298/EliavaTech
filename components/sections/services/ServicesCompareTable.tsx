import * as React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { SERVICES_DATA } from "@/content/services";
import { PRICING_HEADER } from "@/content/pricing";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesCompareTable() {
  return (
    <Section className="border-t border-border/60 bg-surface/40">
      <div className="space-y-10 md:space-y-12">
        <SectionHeading
          eyebrow="Service Comparison"
          title="Compare timelines, billing and starting investment"
          description="How each service is scoped, billed and whether it applies to systems you already run."
        />

        <div
          role="region"
          aria-label="Compare services by group, timeline, billing, starting investment and existing system support"
          tabIndex={0}
          className="hidden md:block overflow-x-auto border-t border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Comparison of EliavaTech services by lifecycle group, typical
              timeline, billing model, starting investment and support for
              existing systems.
            </caption>
            <thead>
              <tr className="border-b border-border text-xs font-medium text-text-muted">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-surface/95 py-4 pr-6 font-medium"
                >
                  Service
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Group
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Typical timeline
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Billing
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Starting from
                </th>
                <th scope="col" className="py-4 pl-4 text-right font-medium">
                  Works on existing systems
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-small">
              {SERVICES_DATA.map((service, idx) => {
                const worksOnExisting =
                  service.engagements.includes("existing");
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <tr
                    key={service.slug}
                    className="transition-colors duration-150 hover:bg-surface-2/40"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-surface/95 py-5 pr-6 font-medium text-text"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-baseline gap-3 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                      >
                        <span className="font-mono text-xs text-text-muted tabular-nums">
                          {num}
                        </span>
                        <span className="font-heading text-base font-semibold">
                          {service.title}
                        </span>
                      </Link>
                    </th>
                    <td className="py-5 px-4 text-text-muted">
                      {service.group}
                    </td>
                    <td className="py-5 px-4 text-text">{service.timeline}</td>
                    <td className="py-5 px-4 text-text-muted">
                      {service.billing}
                    </td>
                    <td className="py-5 px-4 font-mono text-xs font-medium text-text tabular-nums">
                      {service.startingPrice}
                    </td>
                    <td className="py-5 pl-4 text-right">
                      {worksOnExisting ? (
                        <span className="inline-flex items-center justify-end">
                          <Check
                            strokeWidth={2}
                            aria-hidden="true"
                            className="h-4 w-4 text-primary"
                          />
                          <span className="sr-only">Yes</span>
                        </span>
                      ) : (
                        <span className="text-text-muted">
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">No</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <dl className="md:hidden border-t border-border divide-y divide-border">
          {SERVICES_DATA.map((service, idx) => {
            const worksOnExisting = service.engagements.includes("existing");
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div key={service.slug} className="py-5 space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      {num}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="font-heading text-lg font-semibold text-text hover:text-primary"
                    >
                      {service.title}
                    </Link>
                  </dt>
                  <span className="text-xs text-text-muted shrink-0">
                    {service.group}
                  </span>
                </div>

                <dd className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <div>
                    <span className="block text-text-muted">
                      Typical timeline
                    </span>
                    <span className="font-medium text-text">
                      {service.timeline}
                    </span>
                  </div>
                  <div>
                    <span className="block text-text-muted">Starting from</span>
                    <span className="font-mono font-medium text-text tabular-nums">
                      {service.startingPrice}
                    </span>
                  </div>
                  <div>
                    <span className="block text-text-muted">Billing</span>
                    <span className="text-text">{service.billing}</span>
                  </div>
                  <div>
                    <span className="block text-text-muted">
                      Existing systems
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-text">
                      {worksOnExisting ? (
                        <>
                          <Check
                            strokeWidth={2}
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-primary"
                          />
                          <span>Yes</span>
                        </>
                      ) : (
                        <span className="text-text-muted">— No</span>
                      )}
                    </span>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>

        <p className="text-xs text-text-muted leading-relaxed">
          {PRICING_HEADER.disclaimer}{" "}
          <Link
            href="/pricing"
            className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            See full package breakdown on Pricing
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}

export default ServicesCompareTable;
