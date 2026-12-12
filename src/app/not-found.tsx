import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-5 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-lime uppercase">00:04:04:00</p>
      <h1 className="font-display text-6xl tracking-wide uppercase sm:text-8xl">Scene not found.</h1>
      <p className="max-w-md text-muted">This page didn&apos;t make the final cut. Let&apos;s get you back to the main reel.</p>
      <Link href="/" className={buttonClasses("primary")}>
        Back to home
      </Link>
    </main>
  );
}
