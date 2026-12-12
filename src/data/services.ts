import {
  AudioLines,
  Briefcase,
  Captions,
  Cpu,
  Film,
  Lightbulb,
  Megaphone,
  MonitorPlay,
  Palette,
  Share2,
  Shapes,
  Smartphone,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    title: "Social Media Video Editing",
    description: "Scroll-stopping edits shaped for each platform's audience, format and rhythm.",
    icon: Share2,
  },
  {
    title: "Instagram Reels & YouTube Shorts",
    description: "Vertical edits with sharp hooks, fast pacing and on-beat cuts.",
    icon: Smartphone,
  },
  {
    title: "YouTube Video Editing",
    description: "Long-form edits that keep viewers watching — structure, B-roll and retention-minded pacing.",
    icon: MonitorPlay,
  },
  {
    title: "Promotional & Advertising Videos",
    description: "Focused promo edits that present the product clearly and land the message.",
    icon: Megaphone,
  },
  {
    title: "Corporate & Business Videos",
    description: "Polished, on-brand videos for company stories, explainers and internal communication.",
    icon: Briefcase,
  },
  {
    title: "Cinematic Video Editing",
    description: "Mood, rhythm and atmosphere — edits that feel like film, not just footage.",
    icon: Film,
  },
  {
    title: "Motion Graphics & Animated Titles",
    description: "Clean animated titles, lower thirds and graphic elements that support the story.",
    icon: Shapes,
  },
  {
    title: "Color Correction & Grading",
    description: "Balanced, consistent color and a grade that sets the right emotional tone.",
    icon: Palette,
  },
  {
    title: "Transitions & Visual Effects",
    description: "Purposeful transitions and effects that add energy without distracting.",
    icon: Sparkles,
  },
  {
    title: "Sound Design & Audio Sync",
    description: "Music, effects and dialogue mixed and synced so the edit sounds as good as it looks.",
    icon: AudioLines,
  },
  {
    title: "Captions & Animated Subtitles",
    description: "Accurate, readable captions styled to match the brand and boost silent viewing.",
    icon: Captions,
  },
  {
    title: "AI Video Generation",
    description: "AI-generated scenes, visuals and assets that expand what a project can show.",
    icon: WandSparkles,
  },
  {
    title: "AI-Assisted Video Editing",
    description: "AI-supported workflows for faster exploration, experimentation and iteration.",
    icon: Cpu,
  },
  {
    title: "Creative Concepts & Visual Storytelling",
    description: "Ideas, structure and visual direction developed before the first cut is made.",
    icon: Lightbulb,
  },
];
