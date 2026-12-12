import { Clapperboard, Cpu, Smartphone, WandSparkles, type LucideIcon } from "lucide-react";

export interface Tool {
  name: string;
  /** Descriptive capability label — used instead of skill percentages. */
  capability: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  /**
   * Specific products used for this capability. Leave empty until confirmed —
   * the list is hidden when empty. Example: ["Tool A", "Tool B"].
   */
  products?: string[];
}

export const tools: Tool[] = [
  {
    name: "Adobe Premiere Pro",
    capability: "Primary editing suite",
    description:
      "Professional editing, timeline workflows, cutting, pacing, audio synchronization and color workflows.",
    highlights: ["Multi-track timelines", "Pacing & cutting", "Audio sync", "Color workflows"],
    icon: Clapperboard,
  },
  {
    name: "CapCut Pro",
    capability: "Short-form specialist",
    description:
      "Short-form editing, captions, social media formats and fast-paced creative content.",
    highlights: ["Vertical formats", "Auto & styled captions", "Trend-ready edits"],
    icon: Smartphone,
  },
  {
    name: "AI Video Creation",
    capability: "Concepts & visual assets",
    description:
      "AI-assisted generation of visual concepts, scenes and video assets.",
    highlights: ["Concept exploration", "Scene generation", "Visual assets"],
    icon: WandSparkles,
    // TODO(owner): list the AI video tools you actually use, e.g. ["…"].
    products: [],
  },
  {
    name: "AI-Assisted Editing",
    capability: "Workflow support",
    description:
      "Creative workflow support, visual experimentation and editing assistance.",
    highlights: ["Faster iteration", "Visual experimentation", "Editing assistance"],
    icon: Cpu,
    // TODO(owner): list the AI-assisted editing tools you actually use.
    products: [],
  },
];

export const coreSkills = [
  "Storytelling",
  "Cutting & Pacing",
  "Sound Sync",
  "Color Grading",
  "Motion Titles",
  "Captions",
  "Transitions",
  "Multi-Platform Export",
];
