import type { Skill } from "@/types";

export const skills: Skill[] = [
  { name: "AI", level: 95, category: "AI & ML" },
  { name: "Machine Learning", level: 92, category: "AI & ML" },
  { name: "Deep Learning", level: 90, category: "AI & ML" },
  { name: "Computer Vision", level: 88, category: "AI & ML" },
  { name: "NLP", level: 85, category: "AI & ML" },
  { name: "Python", level: 95, category: "Languages" },
  { name: "C++", level: 82, category: "Languages" },
  { name: "JavaScript", level: 90, category: "Languages" },
  { name: "TypeScript", level: 92, category: "Languages" },
  { name: "React", level: 93, category: "Frontend" },
  { name: "Next.js", level: 91, category: "Frontend" },
  { name: "SQL", level: 85, category: "Backend" },
  { name: "Git", level: 94, category: "Tools" },
  { name: "Docker", level: 88, category: "DevOps" },
  { name: "Cloud", level: 86, category: "DevOps" },
];

export const skillCategories = [
  "AI & ML",
  "Languages",
  "Frontend",
  "Backend",
  "DevOps",
  "Tools",
] as const;
