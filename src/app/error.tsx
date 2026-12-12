"use client";

import { useEffect } from "react";
import { buttonClasses } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-5 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-lime uppercase">Playback error</p>
      <h1 className="font-display text-5xl tracking-wide uppercase sm:text-7xl">Something cut out.</h1>
      <p className="max-w-md text-muted">An unexpected error occurred while loading the page. Please try again.</p>
      <button type="button" onClick={reset} className={buttonClasses("primary")}>
        Try again
      </button>
    </main>
  );
}
