import { ArrowUp } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site-config";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  const [primaryWord, ...rest] = siteConfig.brand.split(" ");
  const secondaryWord = rest.join(" ");

  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_auto]">
          <div>
            {/* Editorial wordmark: heavy "AWAIS" over a tracked-out lime "VISUALS". */}
            <a
              href="#home"
              aria-label={`${siteConfig.brand} — back to top`}
              className="group inline-flex flex-col items-start font-display uppercase focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-lime"
            >
              <span
                aria-hidden="true"
                className="text-[clamp(3.75rem,13vw,8.5rem)] leading-[0.82] tracking-[0.04em] text-fg transition-colors duration-500 ease-cine group-hover:text-lime"
              >
                {primaryWord}
              </span>
              <span aria-hidden="true" className="mt-3 flex items-center gap-3 sm:mt-4 sm:gap-4">
                <span className="h-px w-8 bg-lime transition-[width] duration-500 ease-cine group-hover:w-14 sm:w-12 sm:group-hover:w-20" />
                <span className="mr-[-0.38em] text-[clamp(1.35rem,4.2vw,2.6rem)] leading-none tracking-[0.38em] text-lime transition-colors duration-500 ease-cine group-hover:text-fg">
                  {secondaryWord}
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.brand} — the creative studio of {siteConfig.name}, crafting cinematic, story-driven video
              and AI-powered visuals for brands, businesses and digital platforms.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="link-underline text-sm text-fg hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <SocialLinks size="sm" />
            <a
              href="#home"
              className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-lime"
            >
              Back to top
              <span className="flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-lime">
                <ArrowUp
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand}. All rights reserved.
          </p>
          <p className="font-mono tracking-wider">{siteConfig.shortRole}</p>
        </div>
      </div>
    </footer>
  );
}
