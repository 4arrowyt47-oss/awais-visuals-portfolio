/**
 * Central site configuration.
 *
 * Personal links, email and site URL are read from environment variables
 * (see .env.example). Everything else can be edited directly in this file.
 */

/**
 * Site URL priority: NEXT_PUBLIC_SITE_URL → Vercel production domain →
 * Vercel deployment URL → localhost. Set NEXT_PUBLIC_SITE_URL once you have
 * a custom domain.
 */
function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
    process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    try {
      return new URL(raw).toString().replace(/\/$/, "");
    } catch {
      // Ignore malformed values and try the next option.
    }
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  /** Public brand used for the wordmark, titles and metadata. */
  brand: "AWAIS VISUALS",
  /** Personal name — used only where it reads naturally (About, structured data). */
  name: "Muhammad Awais",
  role: "Video Editor | AI Video Creator | Creative Visual Storyteller",
  shortRole: "Video Editor & AI Video Creator",
  experience: "approximately 3 years",
  company: "HesoDevix Studio",

  url: resolveSiteUrl(),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",

  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/muhammad-awais-bb4077416",
    behance: process.env.NEXT_PUBLIC_BEHANCE_URL || "https://www.behance.net/muhammadawais682",
  },

  /**
   * WhatsApp number in international format without "+" or the local leading
   * zero (03418230528 → 923418230528), as wa.me requires.
   */
  whatsapp: {
    number: "923418230528",
    tooltip: "Chat on WhatsApp",
  },

  /** Toggle the small availability indicator in the hero. */
  availability: {
    show: true,
    available: true,
    label: "Available for new projects",
    unavailableLabel: "Currently booked",
  },

  /**
   * Media paths are relative to /public. Missing local files are detected at
   * build time and replaced with designed placeholders — never broken players.
   */
  media: {
    /** Optional portrait shown in the hero monitor, e.g. "/images/portrait.jpg". */
    portrait: "",
    /**
     * The original 30-second reel (vertical 9:16, 720×1280, H.264 + AAC).
     * The MP4 index is at the front so playback starts without a full download.
     */
    showreel: "/videos/awais-visuals-showreel.mp4",
    /** A frame taken from the reel at 0:05. */
    showreelPoster: "/images/awais-visuals-showreel-poster.jpg",
    showreelAspect: "vertical",
    showreelDuration: "0:28",
  },

  seo: {
    title: "AWAIS VISUALS | Video Editor & AI Video Creator",
    description:
      "Explore AWAIS VISUALS, the creative portfolio of Muhammad Awais, showcasing video editing, cinematic storytelling, short-form content, promotional videos, and AI-assisted video creation.",
    keywords: [
      "AWAIS VISUALS",
      "Muhammad Awais",
      "video editor",
      "AI video creator",
      "Premiere Pro editor",
      "CapCut Pro",
      "reels editor",
      "YouTube video editing",
      "motion graphics",
      "color grading",
    ],
  },
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "tools", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SocialNetwork = keyof typeof siteConfig.social;

export const socialLabels: Record<SocialNetwork, string> = {
  linkedin: "LinkedIn",
  behance: "Behance",
};
