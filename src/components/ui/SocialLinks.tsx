import { ArrowUpRight } from "lucide-react";
import { siteConfig, socialLabels, type SocialNetwork } from "@/data/site-config";
import { cn, isDev, isExternalUrl } from "@/lib/utils";

const networks: SocialNetwork[] = ["linkedin", "behance"];

export function isSocialConfigured(network: SocialNetwork) {
  return isExternalUrl(siteConfig.social[network]);
}

interface SocialButtonProps {
  network: SocialNetwork;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Text-labelled social button (no imitation logos). If the profile URL isn't
 * configured it renders a disabled placeholder in development and nothing in
 * production — it never links to a made-up account.
 */
export function SocialButton({ network, size = "md", className }: SocialButtonProps) {
  const label = socialLabels[network];
  const href = siteConfig.social[network];
  const classes = cn(
    "inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors duration-300",
    size === "sm" ? "h-9 px-3.5 text-xs" : "h-11 px-5 text-sm",
    className,
  );

  if (!isExternalUrl(href)) {
    if (!isDev) return null;
    return (
      <span
        aria-disabled="true"
        title={`Set NEXT_PUBLIC_${network.toUpperCase()}_URL in .env.local`}
        className={cn(classes, "cursor-not-allowed border-dashed border-line-strong text-muted/70")}
      >
        {label}
        <span className="font-mono text-[10px] text-lime/80">· not set</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${siteConfig.brand} on ${label} (opens in a new tab)`}
      className={cn(classes, "group border-line-strong text-fg hover:border-lime hover:text-lime")}
    >
      {label}
      <ArrowUpRight
        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export function SocialLinks({ size = "md", className }: { size?: "sm" | "md"; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {networks.map((network) => (
        <SocialButton key={network} network={network} size={size} />
      ))}
    </div>
  );
}

/** Large, prominent profile cards used in the contact section. */
export function SocialCards() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {networks.map((network) => {
        const label = socialLabels[network];
        const href = siteConfig.social[network];
        const blurb = network === "linkedin" ? "Professional profile & experience" : "Project case studies & visuals";

        if (!isExternalUrl(href)) {
          if (!isDev) return null;
          return (
            <li key={network}>
              <div
                aria-disabled="true"
                className="flex h-full flex-col justify-between gap-6 rounded-xl border border-dashed border-line-strong p-5 text-muted"
              >
                <span className="font-display text-3xl tracking-wide text-fg/60 uppercase">{label}</span>
                <span className="font-mono text-[11px] text-lime/80">
                  Set NEXT_PUBLIC_{network.toUpperCase()}_URL in .env.local
                </span>
              </div>
            </li>
          );
        }

        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.brand} on ${label} (opens in a new tab)`}
              className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-line bg-ink-2 p-5 transition-colors duration-300 hover:border-lime/60"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="font-display text-3xl tracking-wide text-fg uppercase transition-colors group-hover:text-lime">
                  {label}
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime"
                  aria-hidden="true"
                />
              </span>
              <span className="text-sm text-muted">{blurb}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
