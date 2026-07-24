export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  from: string;
  to: string | null;
  summary: string;
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  // TODO: Replace with real experience entries
  // Example:
  // {
  //   id: "job-1",
  //   title: "Junior Software Engineer",
  //   company: "Tech Company",
  //   from: "Jan 2024",
  //   to: "Present",
  //   summary: "Building and maintaining web applications...",
  //   stack: ["Next.js", "TypeScript", "PostgreSQL"],
  // },
];

// Empty-state message shown when there's no professional experience yet
export const emptyExperienceMessage =
  "Open to my first opportunity — see Projects for hands-on work.";