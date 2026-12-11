import * as React from "react";
import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";
import {
  WHY_ELIAVA_LEDGER,
  WHY_ELIAVA_OWNERSHIP,
  type StatPointData,
} from "@/content/home";
import { FOUNDERS } from "@/content/founders";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

function StatLedgerRow({ stat }: { stat: StatPointData }) {
  return (
    <div className="flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 cursor-default">
      <dt className="md:col-span-5 flex items-baseline gap-2">
        <span className="font-heading text-4xl lg:text-5xl font-semibold tabular-nums leading-none text-text whitespace-nowrap">
          {stat.value}
          {stat.numberSuffix ?? ""}
        </span>

        {stat.unit && (
          <span className="text-base lg:text-lg font-normal text-text-muted whitespace-nowrap">
            {stat.unit}
          </span>
        )}
      </dt>

      <dd className="md:col-span-7">
        <p className="font-heading text-lg font-semibold text-text">
          {stat.label}
        </p>
        <p className="mt-1 text-small text-text-muted max-w-md leading-relaxed">
          {stat.description}
        </p>
      </dd>
    </div>
  );
}
function OwnershipLedgerRow() {
  return (
    <div className="flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 cursor-default">
      <dt className="md:col-span-5 flex items-center gap-3">
        <ShieldCheck
          strokeWidth={1.5}
          aria-hidden="true"
          className="h-7 w-7 shrink-0 text-primary"
        />
        <span className="font-heading text-2xl font-semibold text-text">
          Full ownership
        </span>
      </dt>

      <dd className="md:col-span-7">
        <p className="font-heading text-lg font-semibold text-text">
          {WHY_ELIAVA_OWNERSHIP.label}
        </p>
        <div className="mt-1 space-y-2">
          <p className="text-small text-text-muted max-w-md leading-relaxed">
            {WHY_ELIAVA_OWNERSHIP.description}
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small font-medium text-text">
            {WHY_ELIAVA_OWNERSHIP.items.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-text-muted">
                    ·
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <span>{item}</span>
                  <Check
                    strokeWidth={2}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-success"
                  />
                </span>
              </React.Fragment>
            ))}
          </p>
        </div>
      </dd>
    </div>
  );
}

export function WhyEliavaSection() {
  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-20">
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <SectionHeading
            eyebrow="Why EliavaTech"
            title="A dependable technology partner for growing businesses"
            description="Honest commitments, direct founder access, and software built to last."
          />

          <div className="flex flex-wrap items-center gap-4">
            <Button
              href="/contact"
              variant="secondary"
              size="md"
              withArrow
              className="w-full sm:w-auto"
            >
              Book a Free Consultation
            </Button>

            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                {FOUNDERS.map((founder) =>
                  founder.photo ? (
                    <Image
                      key={founder.id}
                      src={founder.photo}
                      alt={founder.name}
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-bg"
                    />
                  ) : (
                    <span
                      key={founder.id}
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-xs font-medium text-text ring-2 ring-bg"
                    >
                      {founder.initials}
                    </span>
                  )
                )}
              </div>
              <p className="text-small text-text-muted">
                Replies come from the founders
              </p>
            </div>
          </div>
        </div>

        <dl className="lg:col-span-7 flex flex-col border-t border-border">
          {WHY_ELIAVA_LEDGER.map((stat) => (
            <StatLedgerRow key={stat.id} stat={stat} />
          ))}
          <OwnershipLedgerRow />
        </dl>
      </div>
    </Section>
  );
}

export default WhyEliavaSection;
