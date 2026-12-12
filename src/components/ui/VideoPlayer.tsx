"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Play } from "lucide-react";
import { cn, getVideoEmbedUrl, isExternalUrl } from "@/lib/utils";
import { FramePlaceholder } from "./FramePlaceholder";

export type VideoAspect = "landscape" | "vertical";

interface VideoPlayerProps {
  src: string;
  title: string;
  poster?: string;
  tone?: [string, string];
  className?: string;
  /** Frame shape. Keeps the video's real aspect ratio — never stretched. */
  aspect?: VideoAspect;
  /** Start playback immediately (only used after an explicit user action). */
  startOnMount?: boolean;
  /**
   * Incrementing counter from a parent control (e.g. a "Watch" button). Each
   * change starts playback — always the result of a visitor's click.
   */
  playSignal?: number;
}

const aspectClasses: Record<VideoAspect, string> = {
  landscape: "aspect-video",
  vertical: "aspect-9/16",
};

/**
 * Click-to-play player. Nothing heavy loads until the visitor presses play:
 * native <video> for files, a privacy-friendly iframe for YouTube / Vimeo.
 * Starting one player pauses any other video on the page.
 */
export function VideoPlayer({
  src,
  title,
  poster,
  tone,
  className,
  aspect = "landscape",
  startOnMount = false,
  playSignal = 0,
}: VideoPlayerProps) {
  const [active, setActive] = useState(startOnMount);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const embedUrl = getVideoEmbedUrl(src);

  useEffect(() => {
    if (playSignal > 0) {
      setActive(true);
      videoRef.current?.play().catch(() => {
        /* Native controls remain available. */
      });
    }
  }, [playSignal]);

  useEffect(() => {
    if (active && videoRef.current) {
      videoRef.current.play().catch(() => {
        /* Autoplay may be blocked; native controls remain available. */
      });
    }
  }, [active]);

  const pauseOthers = () => {
    document.querySelectorAll("video").forEach((video) => {
      if (video !== videoRef.current && !video.paused) video.pause();
    });
  };

  return (
    <div className={cn("relative w-full overflow-hidden bg-black", aspectClasses[aspect], className)}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <AlertTriangle className="size-6 text-lime" aria-hidden="true" />
          <p className="text-sm text-muted">This video couldn&apos;t be loaded. Please try again later.</p>
        </div>
      ) : active ? (
        embedUrl ? (
          <iframe
            src={`${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
            title={title}
            className="absolute inset-0 size-full"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            aria-label={title}
            className="absolute inset-0 size-full object-contain"
            onPlay={pauseOthers}
            onError={() => setFailed(true)}
          >
            Your browser does not support HTML5 video.
          </video>
        )
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play video: ${title}`}
        >
          {poster ? (
            <Image
              src={poster}
              alt=""
              fill
              sizes={aspect === "vertical" ? "(min-width: 1024px) 420px, 90vw" : "(min-width: 1280px) 1200px, 100vw"}
              className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
              unoptimized={isExternalUrl(poster)}
            />
          ) : (
            <FramePlaceholder tone={tone} label={title} />
          )}
          <span className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
          <span className="relative flex size-20 items-center justify-center rounded-full bg-lime text-ink shadow-[0_0_0_10px_rgb(184_255_101/0.15)] transition-transform duration-500 ease-cine group-hover:scale-110 sm:size-24">
            <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
