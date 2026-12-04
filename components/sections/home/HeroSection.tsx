"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_CONTENT } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";
import { ParticleField } from "@/components/three/ParticleField";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Section 4.2 #1 - Hero Section:
 * - Left: label "Digital solutions for growing businesses", H1 "Building What's Next.",
 *   subtext, buttons "Book a Free Consultation" and "See Our Work", trust line below.
 * - Right: interactive 3D scene that scales down and fades as the hero leaves the screen.
 */
export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] items-center overflow-hidden py-12 md:py-20 border-b border-border/70"
    >
      {/* Subtle corner lighting: soft claret radial glow + faint gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(122, 31, 51, 0.16) 0%, transparent 52%), radial-gradient(circle at 88% 82%, rgba(214, 174, 94, 0.12) 0%, transparent 50%)",
        }}
      />
      <div className="container-max relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column - Text sits on calm, uncluttered space */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8">
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-primary shrink-0" />
            <p className="text-xs sm:text-small font-medium text-text-muted">
              {HERO_CONTENT.label}
            </p>
          </div>

          <SplitHeading
            text={HERO_CONTENT.title}
            as="h1"
            className="text-h1 block"
          />

          <p className="text-body text-text-muted max-w-lg leading-relaxed">
            {HERO_CONTENT.subtext}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton cursorLabel="Book">
              <Button href={HERO_CONTENT.primaryCta.href} variant="primary" size="lg" withArrow>
                {HERO_CONTENT.primaryCta.label}
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button href={HERO_CONTENT.secondaryCta.href} variant="secondary" size="lg">
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </MagneticButton>
          </div>

          <div className="pt-6 border-t border-border/70 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { code: "01", label: "Websites" },
              { code: "02", label: "Automation" },
              { code: "03", label: "Software" },
              { code: "04", label: "Cloud Care" },
            ].map((item) => (
              <div key={item.code} className="flex items-center gap-2">
                <span className="text-xs font-medium text-primary tabular-nums">
                  {item.code}
                </span>
                <span className="text-xs text-text-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 3D Scene (The single crafted visual focal point) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { opacity: sceneOpacity }
          }
          className="relative lg:col-span-6 will-change-[opacity]"
        >
          <ParticleField />
          <HeroSceneLoader />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
