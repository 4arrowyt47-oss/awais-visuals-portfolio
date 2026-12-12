import { siteConfig } from "@/data/site-config";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  { value: "~3", unit: "YRS", label: "Approximate years of video editing experience" },
  { value: "Edit", label: "Video editing — cutting, pacing, sound and color" },
  { value: "AI", label: "AI video creation and AI-assisted workflows" },
  { value: "Story", label: "Creative storytelling for brands and platforms" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-7"
            index="01"
            eyebrow="About"
            id="about-title"
            title={
              <>
                Behind every frame, <span className="text-lime">there&apos;s a story.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-muted sm:text-lg lg:col-span-5 lg:pt-16">
            <p>
              I&apos;m <span className="text-fg">{siteConfig.name}</span>, the editor behind{" "}
              <span className="text-fg">{siteConfig.brand}</span> — a video editor and AI video creator with
              approximately three years of experience shaping raw footage into content people want to watch.
            </p>
            <p>
              I work as a Video Editor at <span className="text-fg">{siteConfig.company}</span>, a software and
              marketing company, where I edit and produce video for marketing and communication.
            </p>
            <p>
              My approach combines storytelling, pacing, music, transitions and visual effects with AI-assisted creative
              workflows. Every cut has a reason — every frame earns its place.
            </p>
            <p className="flex items-center gap-3 pt-2 text-sm text-fg">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-lime" aria-hidden="true" />
              Currently — Video Editor at {siteConfig.company}
            </p>
          </Reveal>
        </div>

        <Stagger as="ul" className="mt-20 grid grid-cols-1 gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <StaggerItem
              as="li"
              key={item.label}
              className="group relative bg-ink px-1 py-10 sm:px-8"
            >
              <span className="absolute top-0 left-0 h-px w-0 bg-lime transition-all duration-700 ease-cine group-hover:w-full" aria-hidden="true" />
              <p className="font-display text-6xl tracking-wide text-fg uppercase sm:text-7xl">
                {item.value}
                {item.unit ? <span className="ml-2 align-top text-2xl text-lime">{item.unit}</span> : null}
              </p>
              <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">{item.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
