export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools" | "Other";

export interface SkillItem {
  name: string;
  icon: string;
  level?: number;
}

export interface SkillGroup {
  category: SkillCategory;
  items: SkillItem[];
}

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js", icon: "nextjs", level: 90 },
      { name: "React", icon: "react", level: 90 },
      { name: "TypeScript", icon: "typescript", level: 85 },
      { name: "Tailwind CSS", icon: "tailwindcss", level: 90 },
      { name: "HTML5", icon: "html5", level: 95 },
      { name: "CSS3", icon: "css3", level: 90 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs", level: 80 },
      { name: "Express", icon: "expressjs", level: 80 },
      { name: "Python", icon: "python", level: 75 },
      { name: "REST APIs", icon: "rest", level: 85 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", icon: "postgresql", level: 75 },
      { name: "MongoDB", icon: "mongodb", level: 70 },
      { name: "Prisma", icon: "prisma", level: 80 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "git", level: 85 },
      { name: "Docker", icon: "docker", level: 65 },
      { name: "VS Code", icon: "vscode", level: 90 },
      { name: "Figma", icon: "figma", level: 60 },
    ],
  },
  {
    category: "Other",
    items: [
      { name: "Linux", icon: "linux", level: 75 },
      { name: "Data Structures", icon: "dsa", level: 80 },
      { name: "Algorithms", icon: "algo", level: 80 },
    ],
  },
];