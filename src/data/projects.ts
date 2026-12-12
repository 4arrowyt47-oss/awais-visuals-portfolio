/**
 * Portfolio projects.
 *
 * Every entry below is a PLACEHOLDER slot (placeholder: true). Replace them
 * with real work:
 *   1. Put the thumbnail in /public/images/projects/  (e.g. brand-film.jpg)
 *   2. Put the video in     /public/videos/projects/  (e.g. brand-film.mp4)
 *      — or use a YouTube / Vimeo / direct .mp4 URL in `videoUrl`.
 *   3. Update the text fields and set `placeholder: false`.
 *
 * Local files that don't exist are ignored automatically, so the card falls
 * back to its designed placeholder instead of showing a broken image.
 */

import type { VideoAspect } from "@/components/ui/VideoPlayer";

export type ProjectCategory =
  | "social"
  | "reels"
  | "commercials"
  | "corporate"
  | "motion"
  | "ai";

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "social", label: "Social Media" },
  { id: "reels", label: "Reels & Shorts" },
  { id: "commercials", label: "Commercials" },
  { id: "corporate", label: "Corporate" },
  { id: "motion", label: "Motion Graphics" },
  { id: "ai", label: "AI Creations" },
];

export const categoryLabel = (id: ProjectCategory): string =>
  projectCategories.find((c) => c.id === id)?.label ?? id;

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  /** Path under /public (e.g. "/images/projects/x.jpg") or an https URL. */
  thumbnail?: string;
  /** Path under /public, a direct video URL, or a YouTube / Vimeo link. */
  videoUrl?: string;
  /** Shape of the video. Defaults to "landscape"; "vertical" keeps 9:16 media uncropped. */
  aspect?: VideoAspect;
  tools: string[];
  tags?: string[];
  featured: boolean;
  client?: string;
  year?: string;
  /** Marks a sample slot. Shows a "Sample" badge until real work is added. */
  placeholder: boolean;
  /** Two hex colors used for the generated placeholder artwork. */
  tone: [string, string];
}

export const projects: Project[] = [
  {
    id: "brand-story-film",
    title: "Brand Story Film",
    category: "commercials",
    description:
      "A vertical product commercial for a fragrance — low-key lighting, close detail shots and a clean hero reveal, cut for 9:16 platforms.",
    /** Poster: a frame from the video at 0:06. */
    thumbnail: "/images/projects/brand-story-film.jpg",
    videoUrl: "/videos/commercial%201.mp4",
    aspect: "vertical",
    tools: ["Premiere Pro"],
    tags: ["Cinematic", "Color Grade", "9:16"],
    featured: true,
    placeholder: false,
    tone: ["#B8FF65", "#55D6A0"],
  },
  {
    id: "product-launch-reel",
    title: "Product Launch Reel",
    category: "reels",
    description:
      "A vertical automotive reel — sports cars cutting through a city at night, moody teal reflections and motion-driven pacing.",
    /** Poster: a frame from the video at 0:03. */
    thumbnail: "/images/projects/product-launch-reel.jpg",
    videoUrl: "/videos/sports%20and%20reels%201.mp4",
    aspect: "vertical",
    tools: ["CapCut Pro"],
    tags: ["9:16", "Automotive"],
    featured: false,
    placeholder: false,
    tone: ["#55D6A0", "#1F6F52"],
  },
  {
    id: "social-campaign-series",
    title: "Social Campaign Series",
    category: "social",
    description:
      "A widescreen social media content promo — phone and desktop feed mockups sweep past in 3D under a bold gold title reveal.",
    /** Poster: a frame from the video at 0:03. */
    thumbnail: "/images/projects/social-campaign-series.jpg",
    videoUrl: "/videos/social%20compaign%20series.mp4",
    tools: ["Premiere Pro", "CapCut Pro"],
    tags: ["Multi-format", "16:9", "Social"],
    featured: false,
    placeholder: false,
    tone: ["#D7FF9E", "#2D5A43"],
  },
  {
    id: "ai-concept-trailer",
    title: "AI Concept Trailer",
    category: "ai",
    description:
      "A widescreen AI concept trailer — floating fantasy islands, an editing-suite reveal and a cinematic city skyline, tied together with bold title cards.",
    /** Poster: a frame from the video at 0:02. */
    thumbnail: "/images/projects/ai-concept-trailer.jpg",
    videoUrl: "/videos/ai%20concept%20trailer.mp4",
    tools: ["AI video tools", "Premiere Pro"],
    tags: ["AI-Assisted", "Sound Design", "16:9"],
    featured: true,
    placeholder: false,
    tone: ["#7CF0C0", "#B8FF65"],
  },
  {
    id: "company-culture-video",
    title: "Company Culture Video",
    category: "corporate",
    description:
      "A widescreen company culture video — team collaboration shots, a to-camera leader interview with a clean lower third, and title cards on people and culture.",
    /** Poster: a frame from the video at 0:02. */
    thumbnail: "/images/projects/company-culture-video.jpg",
    videoUrl: "/videos/company%20culture%20video.mp4",
    tools: ["Premiere Pro"],
    tags: ["Interviews", "Lower Thirds", "16:9"],
    featured: true,
    placeholder: false,
    tone: ["#A2B3A8", "#55D6A0"],
  },
  {
    id: "kinetic-title-sequence",
    title: "Kinetic Title Sequence",
    category: "motion",
    description:
      "A widescreen kinetic title sequence — bold 3D chrome lettering, glowing wireframe cubes and light flares building to a branded end card.",
    /** Poster: a frame from the video at 0:02. */
    thumbnail: "/images/projects/kinetic-title-sequence.jpg",
    videoUrl: "/videos/kinetic%20title%20sequance.mp4",
    tools: ["Premiere Pro"],
    tags: ["Typography", "3D Titles", "16:9"],
    featured: false,
    placeholder: false,
    tone: ["#B8FF65", "#10271D"],
  },
  {
    id: "promotional-ad-spot",
    title: "Promotional Ad Spot",
    category: "commercials",
    description:
      "A widescreen product commercial for a sneaker — textured macro detail, dramatic low-key lighting and a floating hero shot on deep green.",
    /** Poster: a frame from the video at 0:07. */
    thumbnail: "/images/projects/promotional-ad-spot-sneaker.jpg",
    videoUrl: "/videos/Commercial%202.mp4",
    tools: ["Premiere Pro", "CapCut Pro"],
    tags: ["Advertising", "16:9", "Product"],
    featured: false,
    placeholder: false,
    tone: ["#55D6A0", "#B8FF65"],
  },
  {
    id: "short-form-hook-edits",
    title: "Short-Form Hook Edits",
    category: "reels",
    description:
      "A vertical basketball reel — arena lighting, low-angle court shots and a bouncing-ball hook built for Shorts and Reels.",
    /** Poster: a frame from the video at 0:03. */
    thumbnail: "/images/projects/short-form-hook-edits.jpg",
    videoUrl: "/videos/sports%20and%20reels%202.mp4",
    aspect: "vertical",
    tools: ["CapCut Pro"],
    tags: ["Shorts", "Reels", "9:16", "Sports"],
    featured: true,
    placeholder: false,
    tone: ["#E6FFC7", "#1A3D2E"],
  },
];
