import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
  className?: string;
}

export function SectionHeading({ index, eyebrow, title, description, id, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-4xl", className)}>
      <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
        <span className="text-lime">{index}</span>
        <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.92] tracking-tight text-fg uppercase"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
