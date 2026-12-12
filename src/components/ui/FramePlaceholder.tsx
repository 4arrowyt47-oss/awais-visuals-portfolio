import { cn } from "@/lib/utils";

interface FramePlaceholderProps {
  tone?: [string, string];
  label: string;
  code?: string;
  className?: string;
  /** Hide letterbox bars for small or square frames. */
  letterbox?: boolean;
  /** Put the label at the bottom when the top corner is covered by other UI. */
  labelPlacement?: "top" | "bottom";
}

/**
 * Generated cinematic artwork used wherever real media hasn't been added yet.
 * Pure CSS — no network requests, no broken images.
 */
export function FramePlaceholder({
  tone = ["#B8FF65", "#55D6A0"],
  label,
  code = "00:00:00:00",
  className,
  letterbox = true,
  labelPlacement = "top",
}: FramePlaceholderProps) {
  const [a, b] = tone;
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden bg-ink-2", className)}
      style={{
        background: `radial-gradient(90% 70% at 78% 18%, ${a}38, transparent 60%), radial-gradient(80% 70% at 8% 100%, ${b}30, transparent 62%), linear-gradient(165deg, #0f241b 0%, #07130f 70%)`,
      }}
    >
      {/* Abstract "scene": a horizon and a light orb */}
      <div
        className="absolute top-[18%] right-[16%] aspect-square w-[34%] rounded-full blur-[2px]"
        style={{ background: `radial-gradient(circle at 40% 40%, ${a}, ${a}00 70%)`, opacity: 0.55 }}
      />
      <div className="absolute inset-x-0 top-[62%] h-px bg-fg/15" />
      <div
        className="absolute inset-x-0 top-[62%] bottom-0"
        style={{ background: `linear-gradient(180deg, ${b}14, transparent 70%)` }}
      />
      <div
        className="absolute -left-1/4 top-0 h-full w-1/2 -skew-x-12"
        style={{ background: `linear-gradient(90deg, transparent, ${a}12, transparent)` }}
      />

      {letterbox ? (
        <>
          <div className="absolute inset-x-0 top-0 h-[7%] bg-black/70" />
          <div className="absolute inset-x-0 bottom-0 h-[7%] bg-black/70" />
        </>
      ) : null}

      <div className="crop-marks absolute inset-[9%]" />

      <span
        className={cn(
          "absolute left-[10%] font-mono text-[10px] tracking-[0.18em] text-fg/60 uppercase",
          labelPlacement === "top" ? "top-[10%]" : "bottom-[10%]",
        )}
      >
        {label}
      </span>
      {code ? (
        <span className="absolute right-[10%] bottom-[10%] font-mono text-[10px] tracking-widest text-fg/50 tabular-nums">
          {code}
        </span>
      ) : null}
    </div>
  );
}
