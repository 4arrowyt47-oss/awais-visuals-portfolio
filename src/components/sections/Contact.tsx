import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { DevHint } from "@/components/ui/DevHint";
import { Reveal } from "@/components/ui/Reveal";
import { SocialCards } from "@/components/ui/SocialLinks";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const { email, formEndpoint } = siteConfig;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line bg-ink-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-144 rounded-full bg-[radial-gradient(circle,rgb(184_255_101/0.1),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              <span className="text-lime">10</span>
              <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
              Contact
            </p>
            <h2
              id="contact-title"
              className="font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] tracking-tight uppercase"
            >
              Have a project <span className="text-lime">in mind?</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Let&apos;s turn your idea into a compelling visual experience.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 space-y-8">
            {email ? (
              <div>
                <p className="mb-2 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Email</p>
                <a
                  href={`mailto:${email}`}
                  className="link-underline inline-flex items-center gap-3 text-xl break-all text-fg hover:text-lime sm:text-2xl"
                >
                  <Mail className="size-5 shrink-0 text-lime" aria-hidden="true" />
                  {email}
                </a>
              </div>
            ) : (
              <DevHint>Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local to show your business email.</DevHint>
            )}
            <SocialCards />
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <ContactForm email={email} endpoint={formEndpoint} />
        </Reveal>
      </div>
    </section>
  );
}
