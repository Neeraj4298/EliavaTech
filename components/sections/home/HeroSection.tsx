"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { HERO_CONTENT } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/lib/motion";

const emptySubscribe = () => () => {};

/**
 * Single-Viewport Hero Section playing the continuous 60fps flat-2D macro-zoom workflow film
 * (`/videos/hero-workflow-film.mp4` & `.webm` in dark mode, `-light` in light mode) in a seamless loop,
 * matching `/video-reference/screen-capture.webm` 1:1.
 */
export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { resolvedTheme } = useTheme();

  const [inView, setInView] = React.useState(true);

  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isLight = hydrated && resolvedTheme === "light";
  const videoMp4 = isLight
    ? "/videos/hero-workflow-film-light.mp4"
    : "/videos/hero-workflow-film.mp4";
  const videoWebm = isLight
    ? "/videos/hero-workflow-film-light.webm"
    : "/videos/hero-workflow-film.webm";
  const posterSrc = isLight
    ? "/videos/hero-workflow-poster-light.webp"
    : "/videos/hero-workflow-poster.webp";

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlay = hydrated && !prefersReducedMotion && inView;

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldPlay, videoMp4]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[600px] lg:h-[calc(100svh-4.5rem)] lg:max-h-[920px] flex-col justify-between overflow-hidden bg-bg pt-2 md:pt-4 pb-8 md:pb-12"
    >
      <div className="container-max flex flex-1 min-h-0 flex-col justify-between gap-2 md:gap-4">
        {/* UPPER/CENTER STAGE: Continuous 60fps Looped Workflow Film filling the stage */}
        <div className="relative flex flex-1 min-h-[300px] md:min-h-[420px] lg:min-h-[480px] items-center justify-center">
          <p className="sr-only">
            Continuous workflow demonstration showing WhatsApp appointment
            booking, connected Google Calendar and Google Sheets automations,
            weekly clinic overview charts, live webpage schedule updates, and
            Razorpay UPI and GST invoicing.
          </p>

          <div
            aria-hidden="true"
            className="hero-stage-mask relative flex h-full w-full items-center justify-center overflow-hidden"
          >
            <video
              ref={videoRef}
              key={videoMp4}
              poster={posterSrc}
              autoPlay={!prefersReducedMotion}
              loop
              muted
              playsInline
              preload="metadata"
              width={1920}
              height={810}
              className="h-full w-full max-h-[480px] md:max-h-[560px] lg:max-h-[640px] max-w-[1380px] object-contain scale-[1.04] md:scale-[1.08] pointer-events-none select-none"
            >
              <source src={videoWebm} type="video/webm" />
              <source src={videoMp4} type="video/mp4" />
            </video>
          </div>
        </div>

        {/* PINNED BOTTOM BAR: H1 + Subtext on Bottom-Left, Primary & Secondary CTAs on Bottom-Right */}
        <div className="mx-auto w-full max-w-5xl shrink-0 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10">
          <div className="lg:col-span-7 space-y-2.5">
            <SplitHeading
              text={HERO_CONTENT.title}
              as="h1"
              className="font-heading text-[2rem] sm:text-[2.5rem] lg:text-[2.95rem] font-semibold leading-[1.08] tracking-[-0.03em] text-text block"
            />

            <p className="text-[15px] md:text-[16px] text-text-muted max-w-[440px] leading-[1.55]">
              {HERO_CONTENT.subtext}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
            <MagneticButton cursorLabel="Book">
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="md"
                withArrow
              >
                {HERO_CONTENT.primaryCta.label}
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="md"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
