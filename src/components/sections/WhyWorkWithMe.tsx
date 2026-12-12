import { values } from "@/data/content";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyWorkWithMe() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <SectionHeading
          index="09"
          eyebrow="Why Work With Me"
          id="why-title"
          title={
            <>
              Craft you can <span className="text-lime">feel.</span>
            </>
          }
        />

        <Stagger as="ul" className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <StaggerItem as="li" key={value.title} className="group relative border-t border-line-strong pt-8">
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-0 bg-lime transition-all duration-700 ease-cine group-hover:w-full"
              />
              <p className="font-display text-7xl leading-none text-fg/10 transition-colors duration-500 group-hover:text-lime/30">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-xl font-semibold text-fg">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{value.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
