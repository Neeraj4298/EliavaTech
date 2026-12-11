"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Copy,
  Factory,
  GraduationCap,
  Pause,
  Play,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { INDUSTRIES_DATA, type IndustryDetailData } from "@/content/industries";
import { INDUSTRY_ITEMS } from "@/content/navigation";
import { INDUSTRY_SHOWCASE } from "@/content/industry-showcase";
import { Tooltip } from "@/components/ui/Tooltip";
import { Reveal } from "@/components/motion/Reveal";
import { IndustrySystemDiagram } from "@/components/sections/home/IndustrySystemDiagram";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  clinics: Stethoscope,
  "real-estate": Building2,
  restaurants: UtensilsCrossed,
  education: GraduationCap,
  retail: Store,
  manufacturing: Factory,
  "professional-services": Briefcase,
};

/**
 * One outcome sentence combining INDUSTRY_SHOWCASE[slug].promise + industry summary
 * trimmed strictly to <= 18 words.
 */
const INDUSTRY_OUTCOME_SENTENCE: Record<string, string> = {
  clinics:
    "Fewer missed calls. Fewer no-shows. Fast clinic website, doctor slot picker, and WhatsApp patient reminders.",
  "real-estate":
    "Every enquiry followed up in seconds with property listings, instant WhatsApp brochures, and a site-visit CRM.",
  restaurants:
    "Direct orders, without 30% commissions, through a QR digital menu, UPI checkout, and WhatsApp alerts.",
  education:
    "More enquiries turned into admissions with course catalogues, demo class booking, and WhatsApp fee reminders.",
  retail:
    "Sell online. Stock and GST handled with variant inventory sync, UPI checkout, and automated invoices.",
  manufacturing:
    "Quote faster. Fewer status calls with searchable B2B specification catalogues, dealer RFQ portals, and order tracking.",
  "professional-services":
    "Book consultations without the back-and-forth using an authority website, Google Meet booking, and automated intake.",
};

const VIDEO_INDUSTRY_SLUGS = new Set(["clinics", "real-estate", "retail"]);

const emptySubscribe = () => () => {};

function CopyExampleRow({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
      <p className="text-small text-text-muted leading-relaxed">{text}</p>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy example"
        className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Copy
          strokeWidth={1.5}
          aria-hidden="true"
          className={cn(
            "h-4 w-4 transition-opacity duration-150",
            copied ? "opacity-0" : "opacity-100"
          )}
        />
        <Check
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            "absolute h-4 w-4 text-text transition-opacity duration-150",
            copied ? "opacity-100" : "opacity-0"
          )}
        />
      </button>
    </div>
  );
}
function IndustryMediaPanel({
  industry,
}: {
  industry: IndustryDetailData;
}) {
  const hasVideo =
    Boolean(industry.conceptProjectSlug) &&
    VIDEO_INDUSTRY_SLUGS.has(industry.slug);

  const frameRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { resolvedTheme } = useTheme();

  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [inView, setInView] = React.useState(false);
  const [hasEnteredView, setHasEnteredView] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [tabVisible, setTabVisible] = React.useState(true);

  React.useEffect(() => {
    if (!hasVideo) return;
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { rootMargin: "120px 0px", threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideo]);

  React.useEffect(() => {
    if (!hasVideo) return;
    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [hasVideo]);

  const activeTheme = hydrated && resolvedTheme === "light" ? "light" : "dark";
  const basePath = `/videos/industries/${industry.slug}-${activeTheme}`;
  const posterPath = `${basePath}-poster.webp`;

  const shouldPlay =
    hasVideo &&
    hydrated &&
    !prefersReducedMotion &&
    hasEnteredView &&
    inView &&
    !paused &&
    tabVisible;

  React.useEffect(() => {
    if (!hasVideo) return;
    const video = videoRef.current;
    if (!video || prefersReducedMotion || !hasEnteredView) return;

    if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      video.load();
    }

    if (shouldPlay) {
      video.play().catch(() => {
        setPaused(true);
      });
    } else {
      video.pause();
    }
  }, [hasVideo, shouldPlay, prefersReducedMotion, hasEnteredView, activeTheme]);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[16/9] w-full rounded-card border border-border bg-surface-2/40 overflow-hidden"
    >
      {hasVideo ? (
        <>
          {prefersReducedMotion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={posterPath}
              alt=""
              aria-hidden="true"
              width={1280}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <video
              key={`${basePath}-${hasEnteredView ? "ready" : "idle"}`}
              ref={videoRef}
              aria-hidden="true"
              muted
              loop
              playsInline
              preload="none"
              poster={posterPath}
              width={1280}
              height={800}
              className="h-full w-full object-cover object-top"
            >
              {hasEnteredView && (
                <>
                  <source src={`${basePath}.webm`} type="video/webm" />
                  <source src={`${basePath}.mp4`} type="video/mp4" />
                </>
              )}
            </video>
          )}

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={
                paused
                  ? `Play ${industry.title} concept project recording`
                  : `Pause ${industry.title} concept project recording`
              }
              aria-pressed={paused}
              className="absolute bottom-2.5 right-2.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface/95">
                {paused ? (
                  <Play
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-primary"
                  />
                ) : (
                  <Pause
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-text"
                  />
                )}
              </span>
            </button>
          )}
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-5 sm:p-8 pb-11 [&_div]:max-w-none [&_div]:h-full [&_div]:w-full [&_svg]:h-full [&_svg]:w-full [&_svg]:max-h-full">
          <IndustrySystemDiagram slug={industry.slug} />
        </div>
      )}

      {/* Bottom-left caption */}
      <div className="pointer-events-none absolute bottom-3 left-3.5 z-20">
        <span className="inline-flex items-center rounded-md border border-border bg-surface/95 px-2.5 py-1 text-xs text-text-muted">
          {hasVideo
            ? "Concept project · screen recording"
            : "Concept workflow diagram"}
        </span>
      </div>
    </div>
  );
}


export function IndustriesPageClient() {
  const [activeSlug, setActiveSlug] = React.useState<string>(
    INDUSTRIES_DATA[0]?.slug ?? "clinics"
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const mobileChipRefs = React.useRef<Record<string, HTMLAnchorElement | null>>(
    {}
  );
  const mobileNavRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = INDUSTRIES_DATA.map((ind) =>
      document.getElementById(`industry-${ind.slug}`)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const slug = entry.target.id.replace(/^industry-/, "");
            setActiveSlug(slug);
          }
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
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
    const target = document.getElementById(`industry-${slug}`);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#industry-${slug}`);
    }
  };

  return (
    <div className="bg-bg pb-12 lg:pb-20">
      {/* Mobile Sticky Horizontal Chip Row (<1024px) */}
      <nav
        aria-label="Industries"
        className="lg:hidden sticky top-16 z-30 border-b border-border bg-bg/95 backdrop-blur-xs"
      >
        <div
          ref={mobileNavRef}
          className="container-max flex items-center gap-2 overflow-x-auto snap-x snap-mandatory py-2.5 no-scrollbar"
        >
          {INDUSTRIES_DATA.map((industry) => {
            const navItem = INDUSTRY_ITEMS.find(
              (item) => item.slug === industry.slug
            );
            const tabLabel = navItem?.tabLabel ?? industry.title;
            const IconComp = INDUSTRY_ICONS[industry.slug] ?? Briefcase;
            const isActive = activeSlug === industry.slug;

            return (
              <a
                key={industry.slug}
                ref={(el) => {
                  mobileChipRefs.current[industry.slug] = el;
                }}
                href={`#industry-${industry.slug}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => handleAnchorClick(e, industry.slug)}
                className={cn(
                  "snap-start shrink-0 inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-small font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "border-text bg-text text-bg"
                    : "border-border bg-surface text-text-muted hover:text-text"
                )}
              >
                <IconComp
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                />
                <span>{tabLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Main 12-Col Container: Rail Col 1, Content Cols 2-12 */}
      <div className="container-max pt-6 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Sticky Vertical Icon Rail (Col 1) */}
          <nav
            aria-label="Industries"
            className="hidden lg:flex lg:col-span-1 sticky top-28 self-start flex-col items-center gap-3 pt-6"
          >
            {INDUSTRIES_DATA.map((industry) => {
              const IconComp = INDUSTRY_ICONS[industry.slug] ?? Briefcase;
              const isActive = activeSlug === industry.slug;

              return (
                <Tooltip
                  key={industry.slug}
                  content={industry.title}
                  placement="right"
                >
                  <a
                    href={`#industry-${industry.slug}`}
                    aria-label={industry.title}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => handleAnchorClick(e, industry.slug)}
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      isActive
                        ? "border-text bg-text text-bg"
                        : "border-border bg-surface text-text-muted hover:text-text"
                    )}
                  >
                    <IconComp
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  </a>
                </Tooltip>
              );
            })}
          </nav>

          {/* Content Column (Cols 2-12) */}
          <div className="lg:col-span-11 divide-y divide-border/60">
            {INDUSTRIES_DATA.map((industry, idx) => {
              const navItem = INDUSTRY_ITEMS.find(
                (item) => item.slug === industry.slug
              );
              const tabLabel = navItem?.tabLabel ?? industry.title;
              const IconComp = INDUSTRY_ICONS[industry.slug] ?? Briefcase;
              const showcase = INDUSTRY_SHOWCASE[industry.slug];
              const outcomeText =
                INDUSTRY_OUTCOME_SENTENCE[industry.slug] ??
                `${showcase?.promise ?? ""} ${industry.summary}`;

              const stickyPanelClasses = [
                "lg:sticky lg:top-[7rem] lg:z-10 lg:mb-40",
                "lg:sticky lg:top-[8.5rem] lg:z-20 lg:mb-32",
                "lg:sticky lg:top-[10rem] lg:z-30 lg:mb-14",
              ] as const;

              return (
                <section
                  key={industry.slug}
                  id={`industry-${industry.slug}`}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start py-6 first:pt-6"
                >
                  {/* LEFT CARD (Cols 1-5, sticky top-28 on lg, h-[480px]) */}
                  <div className="lg:col-span-5 lg:sticky lg:top-28">
                    <Reveal
                      yOffset={16}
                      duration={0.5}
                      delay={0}
                      className="rounded-card border border-border bg-surface-2/40 p-8 lg:h-[480px] flex flex-col justify-between gap-10 lg:gap-6"
                    >
                      {/* Top: "01" font-mono text-xs text-text-muted + Concept label + 56px icon */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex items-center gap-2">
                          <span className="font-mono text-xs text-text-muted tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-xs text-text-muted"
                          >
                            ·
                          </span>
                          <span className="text-xs text-text-muted">
                            Concept
                          </span>
                        </div>
                        <IconComp
                          strokeWidth={1.25}
                          aria-hidden="true"
                          className="h-14 w-14 shrink-0 text-text-muted"
                        />
                      </div>

                      {/* Bottom: Industry Title, Outcome Sentence (<=18 words), Explore Link */}
                      <div className="space-y-4">
                        <h2 className="font-heading text-3xl font-semibold text-text">
                          {industry.title}
                        </h2>
                        <p className="text-body text-text-muted">
                          {outcomeText}
                        </p>
                        <div className="pt-1">
                          <Link
                            href={`/industries/${industry.slug}`}
                            className="group inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                          >
                            <span>Explore {tabLabel}</span>
                            <ArrowRight
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                            />
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* RIGHT COLUMN (Cols 6-12, flex-col gap-5) */}
                  <div className="lg:col-span-7 flex flex-col gap-5">
                    {/* a) MEDIA PANEL */}
                    <Reveal yOffset={16} duration={0.5} delay={0.08}>
                      <IndustryMediaPanel industry={industry} />
                    </Reveal>

                    {/* b) THREE STACKED SUB-PANELS */}
                    {industry.panels.map((panel, panelIdx) => {
                      const isLastPanel =
                        panelIdx === industry.panels.length - 1;

                      return (
                        <div
                          key={panel.label}
                          className={cn(
                            "min-h-[220px] rounded-card border border-border bg-surface p-6 lg:p-7 flex flex-col justify-between",
                            stickyPanelClasses[panelIdx]
                          )}
                        >
                          <Reveal
                            yOffset={16}
                            duration={0.5}
                            delay={0.08 * (panelIdx + 2)}
                            className="flex flex-1 flex-col justify-between"
                          >
                            <div>
                              <h3 className="text-small font-medium text-text">
                                {panel.label}
                              </h3>
                              <div className="mt-4 border-t border-border divide-y divide-border pt-2">
                                {panel.items.map((itemText) => (
                                  <CopyExampleRow
                                    key={itemText}
                                    text={itemText}
                                  />
                                ))}
                              </div>
                            </div>

                            {isLastPanel && (
                              <div className="mt-4 border-t border-border pt-3.5 flex items-center justify-end">
                                <Link
                                  href="/contact"
                                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                                >
                                  <span>Use these in your brief</span>
                                  <ArrowRight
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                                  />
                                </Link>
                              </div>
                            )}
                          </Reveal>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default IndustriesPageClient;
