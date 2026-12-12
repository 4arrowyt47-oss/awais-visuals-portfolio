import { Settings2 } from "lucide-react";
import { cn, isDev } from "@/lib/utils";

/**
 * Configuration reminder for the site owner. Rendered only in development
 * (`npm run dev`), never in the production build visitors see.
 */
export function DevHint({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!isDev) return null;
  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-md border border-dashed border-lime/40 bg-lime/5 px-3 py-2 font-mono text-[11px] leading-relaxed text-lime/90",
        className,
      )}
    >
      <Settings2 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-medium">Setup:</strong> {children}
      </span>
    </p>
  );
}
