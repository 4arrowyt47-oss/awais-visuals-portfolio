import { projects } from "@/data/projects";
import { resolveMedia } from "@/lib/media";
import { DevHint } from "@/components/ui/DevHint";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGallery } from "./PortfolioGallery";

export function Portfolio() {
  // Drop media paths that don't exist so cards fall back to designed placeholders.
  const resolved = projects.map((project) => ({
    ...project,
    thumbnail: resolveMedia(project.thumbnail),
    videoUrl: resolveMedia(project.videoUrl),
  }));
  const hasSamples = resolved.some((p) => p.placeholder);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Featured Portfolio"
            id="portfolio-title"
            title={
              <>
                Selected work. <span className="text-outline">Carefully crafted.</span>
              </>
            }
          />
          {hasSamples ? (
            <Reveal delay={0.1} className="max-w-xs">
              <p className="border-l border-lime/60 pl-4 text-sm leading-relaxed text-muted">
                The portfolio is being curated. Slots marked <span className="text-lime">Sample</span> show the
                formats I work in — finished projects will replace them.
              </p>
            </Reveal>
          ) : null}
        </div>

        <DevHint className="mt-8">
          Edit projects in src/data/projects.ts. Add thumbnails to public/images/projects/ and videos to
          public/videos/projects/ (or use YouTube / Vimeo / .mp4 URLs), then set placeholder: false.
        </DevHint>

        <PortfolioGallery projects={resolved} />
      </div>
    </section>
  );
}
