"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { categoryLabel, type Project } from "@/data/projects";
import { cn, isDirectVideo, isExternalUrl } from "@/lib/utils";
import { FramePlaceholder } from "./FramePlaceholder";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const canPreview = !!project.videoUrl && isDirectVideo(project.videoUrl);
  const number = String(index + 1).padStart(2, "0");
  const vertical = project.aspect === "vertical";

  // Muted hover preview; `fit` is object-contain inside a 9:16 frame so nothing is cropped.
  const previewVideo = (fit: "object-cover" | "object-contain") => (
    <video
      ref={videoRef}
      src={project.videoUrl}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn(
        "absolute inset-0 size-full transition-opacity duration-500",
        fit,
        previewing ? "opacity-100" : "opacity-0",
      )}
    />
  );

  const startPreview = () => {
    if (!canPreview || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setPreviewing(true)).catch(() => setPreviewing(false));
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setPreviewing(false);
  };

  return (
    <article
      className="group relative flex h-full flex-col"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border border-line bg-ink-2 transition-[border-color,box-shadow] duration-500 group-hover:border-lime/40 group-hover:shadow-[0_30px_80px_-30px_rgb(184_255_101/0.3)]",
          project.featured ? "aspect-16/10 lg:aspect-video" : "aspect-16/10",
        )}
      >
        <div className="absolute inset-0 transition-transform duration-900 ease-cine group-hover:scale-[1.04]">
          {vertical ? (
            // Blurred, dimmed copy of the poster fills the wide card behind the 9:16 frame.
            <>
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="scale-125 object-cover opacity-45 blur-2xl"
                  unoptimized={isExternalUrl(project.thumbnail)}
                />
              ) : null}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(184_255_101/0.08),transparent_65%)]" />
            </>
          ) : project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`Thumbnail for ${project.title}`}
              fill
              sizes={project.featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover"
              unoptimized={isExternalUrl(project.thumbnail)}
            />
          ) : (
            <FramePlaceholder
              tone={project.tone}
              label={`${project.placeholder ? "Sample slot" : "Project"} · ${number}`}
              labelPlacement="bottom"
              code=""
            />
          )}
        </div>

        {vertical ? (
          <div className="absolute top-[6%] left-1/2 aspect-9/16 h-[88%] -translate-x-1/2 overflow-hidden rounded-md border border-line-strong bg-black shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] transition-[border-color] duration-500 group-hover:border-lime/40">
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt={`Thumbnail for ${project.title}`}
                fill
                sizes="(min-width: 1024px) 12vw, (min-width: 640px) 20vw, 40vw"
                className="object-contain"
                unoptimized={isExternalUrl(project.thumbnail)}
              />
            ) : (
              <FramePlaceholder tone={project.tone} label={number} letterbox={false} code="" />
            )}
            {canPreview ? previewVideo("object-contain") : null}
          </div>
        ) : canPreview ? (
          previewVideo("object-cover")
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />

        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-fg uppercase backdrop-blur-sm">
            {categoryLabel(project.category)}
          </span>
          {project.placeholder ? (
            <span className="rounded-full border border-lime/50 bg-ink/70 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-lime uppercase backdrop-blur-sm">
              Sample
            </span>
          ) : null}
        </div>

        <span className="pointer-events-none absolute right-4 bottom-4 flex size-12 items-center justify-center rounded-full bg-lime text-ink opacity-90 transition-all duration-500 ease-cine group-hover:scale-110 group-hover:opacity-100 sm:size-14">
          <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 pt-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-lime">{number}</span>
          <h3 className="font-display text-2xl tracking-wide text-fg uppercase sm:text-[1.7rem]">
            <button
              type="button"
              onClick={(e) => onOpen(project, e.currentTarget)}
              className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-focus-visible:text-lime"
            >
              {project.title}
              <span className="sr-only"> — open project details</span>
            </button>
          </h3>
          {project.year ? <span className="ml-auto font-mono text-xs text-muted">{project.year}</span> : null}
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted">{project.description}</p>
        {project.tags?.length ? (
          <ul className="mt-1 flex flex-wrap gap-2" aria-label="Tags">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {/* Visible focus ring for the stretched button */}
      <span className="pointer-events-none absolute -inset-2 rounded-xl ring-2 ring-lime opacity-0 group-has-focus-visible:opacity-100" />
    </article>
  );
}
