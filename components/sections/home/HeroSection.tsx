"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { HERO_CONTENT } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  EASE_STANDARD,
  MOTION_DURATION,
  usePrefersReducedMotion,
} from "@/lib/motion";

const emptySubscribe = () => () => {};

interface NetworkInformationLike {
  saveData?: boolean;
}

function getShouldSaveOrCoarseMobileSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  const conn =
    nav.connection || nav.mozConnection || nav.webkitConnection;
  if (conn?.saveData) return true;

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isSmallViewport = window.matchMedia("(max-width: 767px)").matches;
  return isCoarsePointer && isSmallViewport;
}

function subscribeMediaChanges(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mqCoarse = window.matchMedia("(pointer: coarse)");
  const mqSmall = window.matchMedia("(max-width: 767px)");
  mqCoarse.addEventListener("change", callback);
  mqSmall.addEventListener("change", callback);
  return () => {
    mqCoarse.removeEventListener("change", callback);
    mqSmall.removeEventListener("change", callback);
  };
}

export function HeroSection() {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isSaveDataOrCoarseMobile = React.useSyncExternalStore(
    subscribeMediaChanges,
    getShouldSaveOrCoarseMobileSnapshot,
    () => false
  );

  const [paused, setPaused] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [tabVisible, setTabVisible] = React.useState(true);
  const [videoMissing, setVideoMissing] = React.useState(false);
  const [posterMissing, setPosterMissing] = React.useState(false);

  React.useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const disableAutoplayVideo =
    prefersReducedMotion || isSaveDataOrCoarseMobile;

  const shouldPlay =
    hydrated &&
    !disableAutoplayVideo &&
    !videoMissing &&
    !paused &&
    inView &&
    tabVisible;

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || disableAutoplayVideo || videoMissing) return;
    if (shouldPlay) {
      video.play().catch(() => {
        setPaused(true);
      });
    } else {
      video.pause();
    }
  }, [shouldPlay, disableAutoplayVideo, videoMissing]);
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-bg pt-16 md:pt-24 pb-0">
      {/* Subtle top radial gradient of primary at 6% opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, var(--primary) 6%, transparent) 0%, transparent 100%)",
        }}
      />

      <div className="container-max relative z-10">
        {/* 1. Centered Copy Block */}
        <Reveal className="mx-auto max-w-3xl text-center space-y-6">
          <div>
            <span className="inline-flex items-center rounded-pill border border-border bg-surface/60 px-3 py-1 text-xs text-text-muted">
              {HERO_CONTENT.label}
            </span>
          </div>

          <SplitHeading
            text={HERO_CONTENT.title}
            as="h1"
            className="text-h1 text-balance text-center block"
          />

          <p className="text-body text-text-muted max-w-xl mx-auto">
            {HERO_CONTENT.subtext}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <MagneticButton className="w-full sm:w-auto" cursorLabel="Book">
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="lg"
                withArrow
                fullWidth
                className="sm:w-auto"
              >
                {HERO_CONTENT.primaryCta.label}
              </Button>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="lg"
                fullWidth
                className="sm:w-auto"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </MagneticButton>
          </div>

          <p className="text-xs text-text-muted">{HERO_CONTENT.trustLine}</p>
        </Reveal>
        {/* 2. Framed Video Card Beneath Copy with Soft Ambient Primary Glow */}
        <motion.div
          ref={frameRef}
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : MOTION_DURATION.slow,
            delay: prefersReducedMotion ? 0 : 0.2,
            ease: EASE_STANDARD,
          }}
          className="relative mx-auto mt-12 md:mt-16 max-w-5xl will-change-[transform,opacity]"
        >
          {/* Soft ambient glow behind the frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -top-10 h-40 rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl"
          />

          <div className="relative rounded-card border border-border bg-surface p-1.5 md:p-2 overflow-hidden">
            {/* Browser-style top bar */}
            <div className="flex h-9 items-center justify-between rounded-t-lg bg-surface-2 px-3.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="text-xs text-text-muted font-mono">
                demo.eliavatech.com
              </span>
              <div className="w-10" aria-hidden="true" />
            </div>

            <div className="relative mt-1.5 aspect-video w-full overflow-hidden rounded-lg bg-surface-2">
              {disableAutoplayVideo ? (
                !posterMissing && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/videos/hero-poster.webp"
                    alt="EliavaTech workflow automation preview"
                    width={1280}
                    height={720}
                    onError={() => setPosterMissing(true)}
                    className="aspect-video h-full w-full rounded-lg object-cover"
                  />
                )
              ) : !videoMissing ? (
                <video
                  ref={videoRef}
                  poster={
                    posterMissing ? undefined : "/videos/hero-poster.webp"
                  }
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  width={1280}
                  height={720}
                  onError={() => setVideoMissing(true)}
                  className="aspect-video h-full w-full rounded-lg object-cover"
                >
                  <source src="/videos/hero.webm" type="video/webm" />
                  <source src="/videos/hero.mp4" type="video/mp4" />
                </video>
              ) : null}

              {/* WCAG Pause/Play Control (44x44px hit area, 32x32px visual) */}
              {!disableAutoplayVideo && !videoMissing && (
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-label={
                    paused
                      ? "Play workflow demo video"
                      : "Pause workflow demo video"
                  }
                  aria-pressed={paused}
                  className="absolute bottom-3 right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface/90">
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
                        className="h-3.5 w-3.5"
                      />
                    )}
                  </span>
                </button>
              )}
            </div>

            {/* Bottom fade into page background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-bg to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
