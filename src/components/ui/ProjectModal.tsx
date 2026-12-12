"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, X } from "lucide-react";
import { categoryLabel, type Project } from "@/data/projects";
import { FramePlaceholder } from "./FramePlaceholder";
import { VideoPlayer } from "./VideoPlayer";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-70 flex items-end justify-center bg-ink/85 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-2xl border border-line bg-ink-2 sm:rounded-2xl"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-ink/80 text-fg backdrop-blur transition-colors hover:bg-lime hover:text-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {project.videoUrl && project.aspect === "vertical" ? (
              // 9:16 player sized to the viewport height so the whole frame stays visible.
              <div className="flex justify-center bg-[radial-gradient(ellipse_at_center,rgb(184_255_101/0.08),transparent_70%)] px-5 pt-16 pb-6 sm:px-10 sm:pt-10 sm:pb-8">
                <div className="w-full max-w-[calc(68svh*9/16)] overflow-hidden rounded-xl border border-line-strong shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
                  <VideoPlayer
                    src={project.videoUrl}
                    poster={project.thumbnail}
                    title={project.title}
                    tone={project.tone}
                    aspect="vertical"
                  />
                </div>
              </div>
            ) : project.videoUrl ? (
              <VideoPlayer
                src={project.videoUrl}
                poster={project.thumbnail}
                title={project.title}
                tone={project.tone}
              />
            ) : (
              <div className="relative aspect-video w-full overflow-hidden">
                <FramePlaceholder tone={project.tone} label={categoryLabel(project.category)} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/40 p-6 text-center">
                  <Film className="size-7 text-lime" aria-hidden="true" />
                  <p className="font-display text-2xl tracking-wide uppercase">Video coming soon</p>
                  <p className="max-w-sm text-sm text-muted">
                    {project.placeholder
                      ? "This is a sample slot. The finished project will appear here."
                      : "The video for this project hasn't been published yet."}
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.6fr_1fr]">
              <div>
                <p className="mb-3 font-mono text-xs tracking-[0.2em] text-lime uppercase">
                  {categoryLabel(project.category)}
                  {project.placeholder ? " · Sample slot" : ""}
                </p>
                <h3 id="project-modal-title" className="font-display text-4xl tracking-wide uppercase sm:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
              </div>
              <dl className="grid content-start gap-5 border-t border-line pt-6 text-sm md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {project.client ? (
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Client</dt>
                    <dd className="mt-1 text-fg">{project.client}</dd>
                  </div>
                ) : null}
                {project.year ? (
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Year</dt>
                    <dd className="mt-1 text-fg">{project.year}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Tools</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="rounded-full border border-line-strong px-3 py-1 text-xs text-fg">
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
                {project.tags?.length ? (
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Tags</dt>
                    <dd className="mt-1 text-fg">{project.tags.join(" · ")}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
