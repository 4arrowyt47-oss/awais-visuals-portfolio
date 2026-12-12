/** Copy and configuration for the smaller sections. */

export const workflowSteps = [
  {
    title: "Understand the Brief",
    description:
      "We start with your goals, audience and platform, so every creative decision has a clear purpose.",
  },
  {
    title: "Plan the Story",
    description:
      "I map out structure, tone and pacing — the hook, the build, and the moment that lands.",
  },
  {
    title: "Select and Organize Footage",
    description:
      "Footage is reviewed, selected and organized so the strongest moments rise to the top.",
  },
  {
    title: "Edit and Refine",
    description:
      "The cut comes together: rhythm, timing and transitions refined through focused feedback rounds.",
  },
  {
    title: "Add Sound, Effects and Color",
    description:
      "Music, sound design, motion graphics and color grading give the edit its final character.",
  },
  {
    title: "Final Review and Export",
    description:
      "A last detailed pass, then delivery in the formats and aspect ratios each platform needs.",
  },
];

export const values = [
  {
    title: "Story-Driven Editing",
    description:
      "Every edit is built around a clear narrative — a hook that earns attention and a structure that holds it.",
  },
  {
    title: "Detail-Oriented Execution",
    description:
      "Clean cuts, synced audio, consistent color and accurate captions. The small things are never an afterthought.",
  },
  {
    title: "Modern AI-Assisted Creativity",
    description:
      "AI-assisted workflows create room to explore more concepts and visual ideas — always guided by an editor's judgment.",
  },
  {
    title: "Platform-Ready Delivery",
    description:
      "Exports tailored to each platform's formats, aspect ratios and specs, ready to publish.",
  },
];

/**
 * AI Creative Lab comparison. Add real images under /public/images/ai-lab/
 * and set `placeholder: false` once all three stages show the same project.
 */
export const aiLab = {
  placeholder: false,
  stages: [
    {
      label: "Original Concept",
      caption: "Sketch → design reference → initial concept.",
      image: "/images/ai-lab/concept.jpg",
    },
    {
      label: "AI-Generated Visual",
      caption: "Original idea → AI generation → cinematic visuals.",
      image: "/images/ai-lab/ai-visual.jpg",
    },
    {
      label: "Final Edited Result",
      caption: "AI footage → professional editing → final commercial.",
      image: "/images/ai-lab/final.jpg",
    },
  ],
  capabilities: [
    { title: "Explore concepts", description: "Test visual directions quickly before committing to a look." },
    { title: "Create visual assets", description: "Generate scenes, backgrounds and elements that footage alone can't provide." },
    { title: "Push the idea further", description: "Experiment with styles and moods, then refine the strongest result by hand." },
  ],
};

export const contactOptions = {
  projectTypes: [
    "Social Media Video",
    "Reels / Shorts",
    "YouTube Video",
    "Promotional / Ad",
    "Corporate Video",
    "Motion Graphics",
    "AI Video",
    "Other",
  ],
  budgetRanges: ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"],
};
