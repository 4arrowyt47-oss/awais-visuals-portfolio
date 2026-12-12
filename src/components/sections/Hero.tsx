"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { buttonClasses } from "@/components/ui/Button";
import { FramePlaceholder } from "@/components/ui/FramePlaceholder";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { cn } from "@/lib/utils";
import { HeroTimeline } from "./HeroTimeline";

const ease = [0.22, 1, 0.36, 1] as const;

const headline: { text: string; accent?: boolean }[] = [
  { text: "Visual stories." },
  { text: "Powerful impact.", accent: true },
];

interface HeroProps {
  portrait?: string;
  /** Resolved showreel paths; undefined when the file isn't in /public. */
  reel?: { src: string; poster?: string };
}

export function Hero({ portrait, reel }: HeroProps) {
  const { availability, media } = siteConfig;
  const [playSignal, setPlaySignal] = useState(0);
  // Without the reel file, "Watch My Showreel" falls back to the Showreel section.
  const watchTarget = reel ? "#hero-reel" : "#showreel";

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-168 w-2xl animate-drift rounded-full bg-[radial-gradient(circle,rgb(184_255_101/0.14),transparent_65%)]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-144 w-xl rounded-full bg-[radial-gradient(circle,rgb(85_214_160/0.12),transparent_65%)]" />
        <div className="bg-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid min-h-svh max-w-7xl items-center gap-12 px-5 pt-28 pb-24 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="lg:col-span-7">
          {availability.show ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2/70 py-1.5 pr-4 pl-3 text-xs text-fg backdrop-blur"
            >
              <span
                className={cn(
                  "size-2 rounded-full",
                  availability.available ? "animate-pulse-soft bg-lime" : "bg-muted",
                )}
                aria-hidden="true"
              />
              {availability.available ? availability.label : availability.unavailableLabel}
            </motion.p>
          ) : null}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
            className="mb-5 font-mono text-xs tracking-[0.2em] text-muted uppercase"
          >
            <span className="text-lime">{siteConfig.brand}</span>
            <span className="mx-2 text-line-strong" aria-hidden="true">
              /
            </span>
            Video Editor | AI Video Creator
          </motion.p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(2.6rem,13vw,6.5rem)] leading-[0.9] tracking-tight uppercase lg:text-[clamp(3.5rem,7.5vw,7.25rem)]"
          >
            {headline.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className={cn("block", line.accent && "text-lime")}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.08 + i * 0.09, ease }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
          >
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Crafting cinematic edits, engaging social content, and AI-powered visual experiences.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={watchTarget}
                className={buttonClasses("primary")}
                onClick={() => {
                  if (reel) setPlaySignal((n) => n + 1);
                }}
              >
                <Play className="size-4 fill-current" aria-hidden="true" />
                Watch My Showreel
              </a>
              <a href="#contact" className={buttonClasses("outline")}>
                Let&apos;s Work Together
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Reel monitor + timeline */}
        <motion.div
          className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-[19rem] xl:max-w-[21rem]"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        >
          {reel ? (
            <figure id="hero-reel" className="scroll-mt-28">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                  Showreel
                </span>
                <span className="tabular-nums">{media.showreelDuration}</span>
              </div>
              <div className="glow-lime overflow-hidden rounded-2xl border border-line">
                <VideoPlayer
                  src={reel.src}
                  poster={reel.poster}
                  aspect={media.showreelAspect}
                  title={`${siteConfig.brand} — Showreel`}
                  playSignal={playSignal}
                />
              </div>
              <figcaption className="sr-only">
                {siteConfig.brand} 30-second showreel. Press play to watch; sound is off until you start it.
              </figcaption>
            </figure>
          ) : (
            <div className="glow-lime relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-line">
              {portrait ? (
                <Image
                  src={portrait}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <FramePlaceholder label="Reel · Frame 0001" code="REC ●" />
              )}
              <a
                href="#showreel"
                className="group absolute inset-0 flex items-center justify-center"
                aria-label="Jump to the showreel"
              >
                <span className="flex size-20 items-center justify-center rounded-full border border-fg/30 bg-ink/40 backdrop-blur-md transition-all duration-500 ease-cine group-hover:scale-110 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                  <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
                </span>
              </a>
            </div>
          )}

          <div className="mt-4">
            <HeroTimeline />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-lime sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line-strong">
          <span className="absolute top-0 left-0 h-3 w-px animate-scroll-dot bg-lime" />
        </span>
      </a>
    </section>
  );
}
