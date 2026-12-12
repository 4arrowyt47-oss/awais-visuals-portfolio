/**
 * Experience timeline. Fill in the dates once confirmed.
 * Dates use "YYYY-MM" format (e.g. "2023-04"); endDate can be "Present".
 * Empty dates are hidden rather than guessed.
 */

export interface ExperienceEntry {
  role: string;
  company: string;
  industry: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  responsibilities: string[];
  /** Optional links to work produced in this role. Hidden when empty. */
  selectedWork: { title: string; href?: string }[];
}

export const overallExperience =
  "Approximately 3 years of overall video editing experience";

export const experience: ExperienceEntry[] = [
  {
    role: "Video Editor",
    company: "HesoDevix Studio",
    industry: "Software & Marketing",
    startDate: "", // TODO(owner): e.g. "2024-01"
    endDate: "Present",
    description:
      "Video editing and creative visual production supporting the company's marketing and communication needs.",
    // Review and adjust these to match your actual day-to-day work.
    responsibilities: [
      "Editing video content for marketing and communication",
      "Producing short-form edits for social media platforms",
      "Adding captions, motion titles, sound and color to final cuts",
      "Applying AI-assisted workflows to explore concepts and visuals",
    ],
    selectedWork: [],
  },
];
