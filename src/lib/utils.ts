export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isExternalUrl(url: string | undefined): url is string {
  return !!url && /^https?:\/\//i.test(url);
}

export function isDirectVideo(url: string): boolean {
  return /\.(mp4|webm|ogg|ogv|mov|m4v)(\?.*)?$/i.test(url);
}

/** Converts a YouTube or Vimeo URL into an embeddable player URL. */
export function getVideoEmbedUrl(url: string): string | null {
  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/i,
  );
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return null;
}

/** Formats "YYYY-MM" as "Apr 2024". Returns "" for empty / invalid input. */
export function formatMonth(value: string): string {
  const match = value.match(/^(\d{4})-(\d{2})$/);
  if (!match) return value === "Present" ? "Present" : "";
  const date = new Date(Number(match[1]), Number(match[2]) - 1, 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export const isDev = process.env.NODE_ENV === "development";
