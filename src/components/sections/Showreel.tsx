import { ArrowRight, Clapperboard } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { resolveMedia } from "@/lib/media";
import { buttonClasses } from "@/components/ui/Button";
import { DevHint } from "@/components/ui/DevHint";
import { FramePlaceholder } from "@/components/ui/FramePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";

export function Showreel() {
  const { media } = siteConfig;
  const src = resolveMedia(media.showreel);
  const poster = resolveMedia(media.showreelPoster);
  const vertical = media.showreelAspect === "vertical";

  const specs = [
    { label: "Runtime", value: media.showreelDuration },
    { label: "Format", value: vertical ? "9:16 · Vertical" : "16:9 · Widescreen" },
    { label: "Audio", value: "Sound on recommended" },
  ];

  return (
    <section id="showreel" aria-labelledby="showreel-title" className="relative overflow-hidden border-t border-line bg-ink-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-160 w-7xl max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(184_255_101/0.09),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-36">
        <Reveal className="lg:col-span-6 lg:col-start-1">
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-muted uppercase">
            <span className="text-lime">04</span> — Showreel
          </p>
          <h2
            id="showreel-title"
            className="font-display text-[clamp(2.4rem,6vw,5.25rem)] leading-[0.92] tracking-tight uppercase"
          >
            A few seconds. <span className="text-lime">A world of storytelling.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Thirty seconds of pacing, sound and colour — the {siteConfig.brand} reel, cut for the platforms people
            actually watch on.
          </p>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {specs.map((spec) => (
              <div key={spec.label} className="bg-ink-2 px-4 py-4">
                <dt className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">{spec.label}</dt>
                <dd className="mt-1.5 text-sm text-fg">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <a href="#contact" className={buttonClasses("outline", "mt-10")}>
            Let&apos;s Work Together
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
          <div className={vertical ? "mx-auto w-full max-w-xs sm:max-w-sm" : undefined}>
            <div className="glow-lime overflow-hidden rounded-2xl border border-line">
              {src ? (
                <VideoPlayer
                  src={src}
                  poster={poster}
                  aspect={media.showreelAspect}
                  title={`${siteConfig.brand} — Showreel`}
                />
              ) : (
                <div className="relative aspect-video w-full">
                  <FramePlaceholder label="Showreel · In the edit" code="00:00:00:00" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <span className="flex size-16 items-center justify-center rounded-full border border-lime/50 bg-ink/60 text-lime backdrop-blur sm:size-20">
                      <Clapperboard className="size-6 sm:size-7" aria-hidden="true" strokeWidth={1.6} />
                    </span>
                    <p className="font-display text-3xl tracking-wide uppercase sm:text-5xl">Showreel coming soon</p>
                    <p className="max-w-md text-sm text-muted sm:text-base">
                      A fresh reel is in the edit. In the meantime, explore the work above or get in touch.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-4 text-center font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              Edited by {siteConfig.brand}
            </p>
          </div>
          {!src ? (
            <DevHint className="mt-4">
              Add your reel and poster, then set their paths in src/data/site-config.ts (media.showreel and
              media.showreelPoster).
            </DevHint>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
