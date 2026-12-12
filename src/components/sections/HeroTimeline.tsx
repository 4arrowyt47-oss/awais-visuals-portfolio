"use client";

import { useEffect, useRef } from "react";

const CYCLE_SECONDS = 12;
const FPS = 25;

const tracks = [
  { name: "V2", clips: [{ l: 9, w: 20 }, { l: 44, w: 26 }, { l: 82, w: 14 }], tone: "bg-mint/70" },
  { name: "V1", clips: [{ l: 0, w: 17 }, { l: 18, w: 25 }, { l: 44, w: 19 }, { l: 64, w: 36 }], tone: "bg-lime/80" },
  { name: "T1", clips: [{ l: 4, w: 11 }, { l: 52, w: 13 }], tone: "bg-fg/40" },
];

// Deterministic waveform so server and client markup match.
const wave = Array.from({ length: 72 }, (_, i) =>
  Math.round(18 + Math.abs(Math.sin(i * 1.37) * Math.cos(i * 0.41)) * 78),
);

function formatTimecode(seconds: number) {
  const total = Math.floor(seconds * FPS);
  const ff = total % FPS;
  const ss = Math.floor(total / FPS) % 60;
  const mm = Math.floor(total / FPS / 60);
  return `00:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
}

/** Decorative editing timeline with a moving playhead and live timecode. */
export function HeroTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (playheadRef.current) playheadRef.current.style.left = "38%";
      return;
    }

    let frame = 0;
    let visible = true;
    let start = performance.now();
    let pausedAt = 0;

    const tick = (now: number) => {
      const elapsed = ((now - start) / 1000) % CYCLE_SECONDS;
      const progress = elapsed / CYCLE_SECONDS;
      if (playheadRef.current) playheadRef.current.style.left = `${progress * 100}%`;
      const tc = formatTimecode(elapsed);
      if (timecodeRef.current) timecodeRef.current.textContent = tc;
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting && !visible) {
        start += performance.now() - pausedAt;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && visible) {
        pausedAt = performance.now();
        cancelAnimationFrame(frame);
      }
      visible = entry.isIntersecting;
    });
    observer.observe(root);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="rounded-xl border border-line bg-ink-2/90 p-3 backdrop-blur-sm sm:p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
        <span>Sequence · Final_Cut_v3</span>
        <span ref={timecodeRef} className="text-lime tabular-nums">
          00:00:00:00
        </span>
      </div>
      <div className="relative">
        <div className="space-y-1.5">
          {tracks.map((track) => (
            <div key={track.name} className="flex items-center gap-2">
              <span className="w-5 font-mono text-[9px] text-muted">{track.name}</span>
              <div className="relative h-4 flex-1 rounded-sm bg-fg/4">
                {track.clips.map((clip) => (
                  <span
                    key={clip.l}
                    className={`absolute inset-y-0 rounded-[3px] ${track.tone}`}
                    style={{ left: `${clip.l}%`, width: `${clip.w}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="w-5 font-mono text-[9px] text-muted">A1</span>
            <div className="flex h-7 flex-1 items-center gap-0.5 rounded-sm bg-fg/4 px-0.5">
              {wave.map((h, i) => (
                <span key={i} className="flex-1 rounded-full bg-mint/50" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
        {/* Playhead spans the clip area (offset by the track label column). */}
        <div className="pointer-events-none absolute -inset-y-1.5 right-0 left-7">
          <div ref={playheadRef} className="absolute inset-y-0 left-0 w-px bg-lime shadow-[0_0_12px_rgb(184_255_101/0.9)]">
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-lime" />
          </div>
        </div>
      </div>
    </div>
  );
}
