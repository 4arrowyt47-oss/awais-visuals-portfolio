import { ArrowUpRight } from "lucide-react";
import { experience, overallExperience } from "@/data/experience";
import { DevHint } from "@/components/ui/DevHint";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatMonth, isExternalUrl } from "@/lib/utils";

function dateRange(start: string, end: string) {
  const from = formatMonth(start);
  const to = formatMonth(end);
  if (from && to) return `${from} — ${to}`;
  if (to === "Present") return "Current role";
  return from || to;
}

export function Experience() {
  const missingDates = experience.some((entry) => !entry.startDate);

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="07"
            eyebrow="Experience"
            id="experience-title"
            title={
              <>
                Creative <span className="text-lime">experience.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{overallExperience}</p>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line">
          {experience.map((entry) => (
            <li key={`${entry.company}-${entry.role}`} className="border-b border-line">
              <Reveal className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-lime uppercase">
                    {entry.endDate === "Present" ? (
                      <span className="size-1.5 animate-pulse-soft rounded-full bg-lime" aria-hidden="true" />
                    ) : null}
                    {dateRange(entry.startDate, entry.endDate)}
                  </p>
                  <p className="mt-4 text-sm text-muted">{entry.industry}</p>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-display text-4xl tracking-wide uppercase sm:text-5xl">
                    {entry.role} <span className="text-muted">—</span>{" "}
                    <span className="text-lime">{entry.company}</span>
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{entry.description}</p>

                  {entry.responsibilities.length > 0 ? (
                    <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-fg/90">
                          <span className="mt-2 h-px w-4 shrink-0 bg-lime" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.selectedWork.length > 0 ? (
                    <div className="mt-10">
                      <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Selected work</p>
                      <ul className="flex flex-wrap gap-2">
                        {entry.selectedWork.map((work) => (
                          <li key={work.title}>
                            {isExternalUrl(work.href) ? (
                              <a
                                href={work.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg transition-colors hover:border-lime hover:text-lime"
                              >
                                {work.title}
                                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="inline-flex rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg">
                                {work.title}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {missingDates ? (
          <DevHint className="mt-6">
            Add employment start/end dates, responsibilities and selected work in src/data/experience.ts.
          </DevHint>
        ) : null}
      </div>
    </section>
  );
}
