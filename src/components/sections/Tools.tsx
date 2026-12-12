import { coreSkills, tools } from "@/data/tools";
import { DevHint } from "@/components/ui/DevHint";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Tools() {
  const unconfiguredAiTools = tools.some((tool) => tool.products && tool.products.length === 0);

  return (
    <section id="tools" aria-labelledby="tools-title" className="relative border-t border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <SectionHeading
          index="06"
          eyebrow="Skills & Tools"
          id="tools-title"
          title={
            <>
              Tools of <span className="text-lime">the craft.</span>
            </>
          }
          description="Industry-standard editing software paired with AI-assisted creation — chosen for what each project needs."
        />

        <Stagger as="ul" className="mt-16 grid gap-5 md:grid-cols-2">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <StaggerItem as="li" key={tool.name}>
                <article className="group relative h-full overflow-hidden rounded-xl border border-line bg-ink p-7 transition-colors duration-500 hover:border-lime/40 sm:p-9">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-[radial-gradient(circle,rgb(184_255_101/0.16),transparent_65%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-14 items-center justify-center rounded-xl border border-line-strong bg-card text-lime">
                      <Icon className="size-6" aria-hidden="true" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-8 font-mono text-[11px] tracking-[0.2em] text-lime uppercase">{tool.capability}</p>
                  <h3 className="mt-2 font-display text-3xl tracking-wide uppercase sm:text-4xl">{tool.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{tool.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${tool.name} capabilities`}>
                    {tool.highlights.map((h) => (
                      <li key={h} className="rounded-full border border-line-strong px-3 py-1 text-xs text-fg">
                        {h}
                      </li>
                    ))}
                  </ul>
                  {tool.products && tool.products.length > 0 ? (
                    <p className="mt-5 text-sm text-muted">
                      <span className="text-fg">Tools used:</span> {tool.products.join(", ")}
                    </p>
                  ) : null}
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {unconfiguredAiTools ? (
          <DevHint className="mt-6">
            List the specific AI tools you use in the `products` field of src/data/tools.ts — the list stays hidden
            until filled in.
          </DevHint>
        ) : null}

        <Reveal className="mt-16">
          <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Core skills</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {coreSkills.map((skill) => (
              <li key={skill} className="flex items-center gap-3 font-display text-2xl tracking-wide text-fg/90 uppercase sm:text-3xl">
                <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
