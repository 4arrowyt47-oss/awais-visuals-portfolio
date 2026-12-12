import fs from "node:fs";
import path from "node:path";

/**
 * Server-only helper. Returns the media path when it can actually be served:
 * remote URLs pass through, local paths are kept only if the file exists in
 * /public. This is what prevents broken images and empty video players.
 */
export function resolveMedia(src: string | undefined): string | undefined {
  if (!src) return undefined;
  if (/^https?:\/\//i.test(src)) return src;
  if (!src.startsWith("/")) return undefined;
  const file = path.join(process.cwd(), "public", decodeURIComponent(src.split("?")[0] ?? ""));
  return fs.existsSync(file) ? src : undefined;
}
