"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Globe,
  LifeBuoy,
  Plug,
  Server,
  Wrench,
} from "lucide-react";
import {
  SERVICES_DATA,
  type ServiceDetailData,
  type ServiceGroup,
  type ServiceIconName,
} from "@/content/services";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<
  ServiceIconName,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Globe,
  Boxes,
  Plug,
  Server,
  Wrench,
  LifeBuoy,
};

interface StackCardData {
  id: string;
  anchorId?: string;
  badgeLeft: string;
  badgeRight: string;
  icon: ServiceIconName;
  title: string;
  description: string;
  bullets: readonly string[];
  footnoteLabel?: string;
  footnoteText?: string;
  footerLeft: string;
  href: string;
  ctaLabel: string;
}

interface ChapterGroup {
  group: ServiceGroup;
  chapterNumber: string;
  cards: [StackCardData, StackCardData];
}

function buildChapters(): ChapterGroup[] {
  const groups: ServiceGroup[] = [
    "Build",
    "Connect",
    "Launch",
    "Improve",
    "Care",
  ];

  return groups.map((group, groupIdx) => {
    const matching = SERVICES_DATA.filter((s) => s.group === group);

    if (matching.length >= 2) {
      const first = matching[0]!;
      const second = matching[1]!;
      const firstIdx = SERVICES_DATA.indexOf(first);
      const secondIdx = SERVICES_DATA.indexOf(second);

      return {
        group,
        chapterNumber: String(groupIdx + 1).padStart(2, "0"),
        cards: [
          toPrimaryServiceCard(first, firstIdx),
          toPrimaryServiceCard(second, secondIdx),
        ],
      };
    }

    const service = matching[0]!;
    const serviceIdx = SERVICES_DATA.indexOf(service);
    return {
      group,
      chapterNumber: String(groupIdx + 1).padStart(2, "0"),
      cards: [
        toPrimaryServiceCard(service, serviceIdx),
        toExistingAndDeliverablesCard(service, serviceIdx),
      ],
    };
  });
}

function toPrimaryServiceCard(
  service: ServiceDetailData,
  serviceIdx: number
): StackCardData {
  const num = String(serviceIdx + 1).padStart(2, "0");
  return {
    id: `${service.slug}-primary`,
    anchorId: `service-${service.slug}`,
    badgeLeft: `${num} · ${service.shortTitle}`,
    badgeRight: service.startingPrice,
    icon: service.icon,
    title: service.title,
    description: service.outcomeShort,
    bullets: service.bullets,
    footnoteLabel: "Typical timeline:",
    footnoteText: `${service.timeline} · ${service.billing}`,
    footerLeft: `${service.startingPrice} · ${service.billing}`,
    href: `/services/${service.slug}`,
    ctaLabel: "View scope",
  };
}

function toExistingAndDeliverablesCard(
  service: ServiceDetailData,
  serviceIdx: number
): StackCardData {
  const num = String(serviceIdx + 1).padStart(2, "0");
  return {
    id: `${service.slug}-existing`,
    badgeLeft: `${num} · Existing setups & deliverables`,
    badgeRight: service.timeline,
    icon: service.icon,
    title: `Working with your existing setup`,
    description: service.existingSystemNote,
    bullets: service.existingSystemBullets,
    footnoteLabel: "Sample deliverables:",
    footnoteText: service.sampleDeliverables.map((d) => d.title).join(" · "),
    footerLeft: `${service.startingPrice} · ${service.billing}`,
    href: `/services/${service.slug}`,
    ctaLabel: `Explore ${service.shortTitle}`,
  };
}

const CHAPTERS: readonly ChapterGroup[] = buildChapters();

function ChapterCardPair({
  cards,
  prefersReducedMotion,
}: {
  cards: [StackCardData, StackCardData];
  prefersReducedMotion: boolean;
}) {
  const secondCardRef = React.useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: secondCardRef,
    offset: ["start 85%", "start 160px"],
  });

  const firstCardScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  return (
    <div className="lg:col-span-8 flex flex-col gap-6 lg:gap-10 lg:pb-8">
      {cards.map((card, cardIdx) => {
        const Icon = SERVICE_ICONS[card.icon];
        const isFirst = cardIdx === 0;

        return (
          <div
            key={card.id}
            ref={isFirst ? undefined : secondCardRef}
            id={card.anchorId}
            className={cn(
              "scroll-mt-28",
              isFirst
                ? "lg:sticky lg:top-28 lg:z-10 lg:mb-20"
                : "lg:sticky lg:top-40 lg:z-20"
            )}
          >
            <motion.article
              style={
                isFirst && !prefersReducedMotion
                  ? {
                      scale: firstCardScale,
                      transformOrigin: "top center",
                    }
                  : undefined
              }
              className="rounded-card border border-border bg-surface overflow-hidden"
            >
              {/* Top Header Bar (remains visible when the second card overlaps at top-40) */}
              <div className="flex h-12 items-center justify-between gap-4 border-b border-border bg-surface-2/40 px-6 sm:px-8">
                <div className="flex items-center gap-2.5 text-xs font-medium text-text">
                  <Icon
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary"
                  />
                  <span className="font-mono tabular-nums">
                    {card.badgeLeft}
                  </span>
                </div>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  {card.badgeRight}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="space-y-2">
                  <h4 className="font-heading text-xl sm:text-2xl font-semibold text-text">
                    {card.title}
                  </h4>
                  <p className="text-body text-text-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <CheckList items={card.bullets} size="sm" />

                {card.footnoteText && (
                  <p className="text-xs text-text-muted leading-relaxed">
                    {card.footnoteLabel && (
                      <span className="font-medium text-text">
                        {card.footnoteLabel}{" "}
                      </span>
                    )}
                    {card.footnoteText}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                  <p className="font-mono text-xs text-text-muted tabular-nums">
                    {card.footerLeft}
                  </p>

                  <Link
                    href={card.href}
                    className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          </div>
        );
      })}
    </div>
  );
}

export function ServicesCapabilityLedger() {
  const [activeSlug, setActiveSlug] = React.useState<string>(
    SERVICES_DATA[0]?.slug ?? "web-development"
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const mobileChipRefs = React.useRef<Record<string, HTMLAnchorElement | null>>(
    {}
  );
  const mobileNavRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const blocks = SERVICES_DATA.map((service) =>
      document.getElementById(`service-${service.slug}`)
    ).filter((el): el is HTMLElement => el !== null);

    if (blocks.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const slug = entry.target.id.replace(/^service-/, "");
            setActiveSlug(slug);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0,
      }
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const container = mobileNavRef.current;
    const chip = mobileChipRefs.current[activeSlug];
    if (!container || !chip) return;

    const targetLeft =
      chip.offsetLeft - container.clientWidth / 2 + chip.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeSlug, prefersReducedMotion]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    e.preventDefault();
    setActiveSlug(slug);
    const target = document.getElementById(`service-${slug}`);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#service-${slug}`);
    }
  };

  return (
    <Section className="border-y border-border/60 bg-surface/40">
      <div className="space-y-12 md:space-y-16">
        <SectionHeading
          eyebrow="Six Ways We Help"
          title="From first build to ongoing care"
        />

        {/* Mobile / Tablet Sticky Horizontal Chip Bar (<1024px) */}
        <nav
          aria-label="Services index"
          className="lg:hidden sticky top-16 z-30 -mx-5 sm:-mx-6 border-b border-border bg-bg/95 px-5 sm:px-6 backdrop-blur-xs"
        >
          <div
            ref={mobileNavRef}
            className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory py-2.5 no-scrollbar"
          >
            {SERVICES_DATA.map((service, idx) => {
              const isActive = activeSlug === service.slug;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <a
                  key={service.slug}
                  ref={(el) => {
                    mobileChipRefs.current[service.slug] = el;
                  }}
                  href={`#service-${service.slug}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => handleAnchorClick(e, service.slug)}
                  className={cn(
                    "snap-start shrink-0 inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-small font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "border-text text-text bg-surface"
                      : "border-border bg-surface text-text-muted hover:text-text"
                  )}
                >
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {num}
                  </span>
                  <span>{service.shortTitle}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Five Sticky Chapters: Left has ONLY the group title, Right has 2 overlapping sticky cards */}
        <div className="divide-y divide-border">
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.group}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start py-12 lg:py-20 first:pt-4 last:pb-4"
            >
              {/* Left Column: Sticky group title ONLY (zero description) */}
              <div className="lg:col-span-4 lg:sticky lg:top-32">
                <span className="block font-mono text-xs text-text-muted tabular-nums">
                  {chapter.chapterNumber}
                </span>
                <h3 className="mt-2 font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-text">
                  {chapter.group}
                </h3>
              </div>

              {/* Right Column: Overlapping Sticky Cards */}
              <ChapterCardPair
                cards={chapter.cards}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default ServicesCapabilityLedger;
