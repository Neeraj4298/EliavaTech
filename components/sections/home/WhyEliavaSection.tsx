"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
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
import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_STANDARD, usePrefersReducedMotion } from "@/lib/motion";

const ROW_REVEAL_DURATION = 0.5;
const ROW_STAGGER = 0.08;
const COUNT_DURATION_MS = 800;

function StatLedgerRow({
  stat,
  index,
}: {
  stat: StatPointData;
  index: number;
}) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const visible = prefersReducedMotion || inView;

  return (
    <motion.div
      ref={rowRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: prefersReducedMotion ? 0 : ROW_REVEAL_DURATION,
        delay: prefersReducedMotion ? 0 : index * ROW_STAGGER,
        ease: EASE_STANDARD,
      }}
      className="flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 cursor-default"
    >
      {/* Number Cell (cols 1-5) */}
      <div className="md:col-span-5 flex items-baseline gap-2">
        <span className="sr-only">
          {stat.value}
          {stat.numberSuffix ?? ""} {stat.unit ?? stat.suffix}
        </span>

        <span
          aria-hidden="true"
          className="font-heading text-5xl lg:text-6xl font-semibold tabular-nums leading-none text-text whitespace-nowrap"
        >
          <StatCounter
            value={stat.value}
            suffix={stat.numberSuffix ?? ""}
            durationMs={COUNT_DURATION_MS}
          />
        </span>

        {stat.unit && (
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={visible ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.25,
              delay: prefersReducedMotion
                ? 0
                : index * ROW_STAGGER + COUNT_DURATION_MS / 1000,
              ease: EASE_STANDARD,
            }}
            className="text-lg lg:text-xl font-normal text-text-muted whitespace-nowrap"
          >
            {stat.unit}
          </motion.span>
        )}
      </div>

      {/* Text Cell (cols 6-12) */}
      <div className="md:col-span-7">
        <dt className="font-heading text-lg font-semibold text-text">
          {stat.label}
        </dt>
        <dd className="mt-1 text-small text-text-muted max-w-sm leading-relaxed">
          {stat.description}
        </dd>
      </div>
    </motion.div>
  );
}
function OwnershipLedgerRow({ index }: { index: number }) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const visible = prefersReducedMotion || inView;

  return (
    <motion.div
      ref={rowRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: prefersReducedMotion ? 0 : ROW_REVEAL_DURATION,
        delay: prefersReducedMotion ? 0 : index * ROW_STAGGER,
        ease: EASE_STANDARD,
      }}
      className="flex-1 min-h-[112px] border-b border-border grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-6 px-3 -mx-3 transition-colors duration-200 hover:bg-surface-2/50 cursor-default"
    >
      {/* Number Cell (cols 1-5) */}
      <div className="md:col-span-5 flex items-center gap-3">
        <ShieldCheck
          strokeWidth={1.5}
          aria-hidden="true"
          className="h-8 w-8 shrink-0 text-primary"
        />
        <span className="font-heading text-2xl font-semibold text-text">
          Full ownership
        </span>
      </div>

      {/* Text Cell (cols 6-12) */}
      <div className="md:col-span-7">
        <dt className="font-heading text-lg font-semibold text-text">
          {WHY_ELIAVA_OWNERSHIP.label}
        </dt>
        <dd className="mt-1 space-y-2">
          <p className="text-small text-text-muted max-w-sm leading-relaxed">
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
        </dd>
      </div>
    </motion.div>
  );
}

/**
 * Section 4.2 #7 - Why EliavaTech:
 * Calm, theme-adaptive proof section where left and right columns share top and bottom edges,
 * and the four ledger rows (3 stats + ownership proof) fill the right column equally.
 */
export function WhyEliavaSection() {
  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-20">
        {/* LEFT (cols 1-5): SectionHeading at top, CTA + Founder Avatars at bottom */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <SectionHeading
            eyebrow="Why EliavaTech"
            title="A dependable technology partner for growing businesses"
            description="Honest commitments, direct founder access, and software built to last."
          />

          <Reveal delay={0.08}>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                href="/contact"
                variant="secondary"
                size="md"
                withArrow
                className="w-full sm:w-auto"
              >
                Talk to a founder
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
          </Reveal>
        </div>

        {/* RIGHT (cols 6-12): 4-Row Semantic Proof Ledger */}
        <dl className="lg:col-span-7 flex flex-col border-t border-border">
          {WHY_ELIAVA_LEDGER.map((stat, idx) => (
            <StatLedgerRow key={stat.id} stat={stat} index={idx} />
          ))}
          <OwnershipLedgerRow index={WHY_ELIAVA_LEDGER.length} />
        </dl>
      </div>
    </Section>
  );
}

export default WhyEliavaSection;
