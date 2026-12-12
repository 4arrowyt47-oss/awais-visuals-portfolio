import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { aiLab } from "@/data/content";
import { resolveMedia } from "@/lib/media";
import { DevHint } from "@/components/ui/DevHint";
import { FramePlaceholder } from "@/components/ui/FramePlaceholder";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stageTones: [string, string][] = [
  ["#A2B3A8", "#1A3D2E"],
  ["#55D6A0", "#B8FF65"],
  ["#B8FF65", "#55D6A0"],
];

export function AICreativeLab() {
  const stages = aiLab.stages.map((stage) => ({ ...stage, image: resolveMedia(stage.image) }));
  // Only show real images as a comparison when every stage has one and it's marked as real.
  const showReal = !aiLab.placeholder && stages.every((s) => s.image);

  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="relative overflow-hidden border-t border-line bg-[#050e0b]">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60 mask-[linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-120 w-240 max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(85_214_160/0.14),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-7"
            index="08"
            eyebrow="AI Video Creation Lab"
            id="ai-lab-title"
            title={
              <>
                Creativity, <span className="text-mint">expanded by AI.</span>
              </>
            }
            description="AI-assisted workflows make it possible to explore more concepts, create visual assets that footage alone can't provide, and develop new kinds of video content — with every result directed, selected and refined in the edit."
          />
          <Stagger as="ul" className="grid content-end gap-px self-end overflow-hidden rounded-xl border border-line bg-line lg:col-span-5">
            {aiLab.capabilities.map((cap, i) => (
              <StaggerItem as="li" key={cap.title} className="flex gap-5 bg-[#050e0b] p-5">
                <span className="font-mono text-xs text-mint">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-semibold text-fg">{cap.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{cap.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Stagger as="ol" stagger={0.12} className="mt-16 grid items-start gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {stages.map((stage, i) => (
            <StaggerItem as="li" key={stage.label} className="relative">
              <figure>
                <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-line bg-ink-2 md:aspect-3/4">
                  {showReal && stage.image ? (
                    <Image
                      src={stage.image}
                      alt={`${stage.label}: ${stage.caption}`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <FramePlaceholder tone={stageTones[i]} label={`Stage 0${i + 1}`} code="DEMO" letterbox={false} />
                      <span className="absolute inset-x-4 bottom-4 rounded-md border border-mint/40 bg-ink/75 px-3 py-2 text-center font-mono text-[10px] tracking-[0.16em] text-mint uppercase backdrop-blur">
                        Demonstration placeholder
                      </span>
                    </>
                  )}
                </div>
                <figcaption className="mt-4">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-mint uppercase">0{i + 1}</p>
                  <p className="mt-1 font-display text-2xl tracking-wide uppercase">{stage.label}</p>
                  <p className="mt-1 text-sm text-muted">{stage.caption}</p>
                </figcaption>
              </figure>
              {i < stages.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-[40%] -right-5 z-10 hidden size-8 items-center justify-center rounded-full border border-line-strong bg-ink text-mint md:right-[-1.15rem] md:flex lg:-right-5"
                >
                  <ArrowRight className="size-4" />
                </span>
              ) : null}
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12">
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            AI tools support the creative process — they don&apos;t replace it. Concepts, selection, pacing and the final
            edit are always shaped by hand.
          </p>
        </Reveal>

        {!showReal ? (
          <DevHint className="mt-6">
            Add matching images to public/images/ai-lab/ (concept.jpg, ai-visual.jpg, final.jpg) and set
            aiLab.placeholder = false in src/data/content.ts.
          </DevHint>
        ) : null}
      </div>
    </section>
  );
}
