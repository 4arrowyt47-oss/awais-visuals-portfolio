import { services } from "@/data/services";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative border-t border-line bg-ink-2">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <SectionHeading
          index="02"
          eyebrow="Services"
          id="services-title"
          title={
            <>
              Edits built for <span className="text-lime">every screen.</span>
            </>
          }
          description="From vertical reels to cinematic brand films — editing, motion, sound, color and AI-assisted creation under one roof."
        />

        <Stagger
          as="ul"
          stagger={0.04}
          className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <StaggerItem as="li" key={service.title} className="h-full">
                <article className="group relative flex h-full flex-col gap-8 bg-ink-2 p-7 transition-colors duration-500 hover:bg-card">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-cine group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-lg border border-line-strong text-lime transition-all duration-500 group-hover:border-lime/60 group-hover:shadow-[0_0_30px_-6px_rgb(184_255_101/0.5)]">
                      <Icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="text-lg leading-snug font-semibold text-fg">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
          {/* Filler cells keep the grid edge clean on wide layouts (14 items in 3- and 4-column grids). */}
          <li aria-hidden="true" className="hidden bg-ink-2 lg:block" />
          <li aria-hidden="true" className="hidden bg-ink-2 xl:block" />
        </Stagger>
      </div>
    </section>
  );
}
