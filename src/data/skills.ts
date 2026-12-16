import type { Skill } from "@/types";

export const skills: Skill[] = [
  { name: "Machine Learning", level: 92, category: "AI & ML" },
  { name: "Deep Learning", level: 90, category: "AI & ML" },
  { name: "Computer Vision", level: 88, category: "AI & ML" },
  { name: "RAG", level: 86, category: "AI & ML" },
  { name: "Prompt Engineering", level: 90, category: "AI & ML" },
  { name: "Python", level: 95, category: "Languages" },
  { name: "C++", level: 82, category: "Languages" },
  { name: "JavaScript", level: 88, category: "Languages" },
  { name: "SQL", level: 85, category: "Languages" },
  { name: "CSS", level: 85, category: "Languages" },
  { name: "React", level: 88, category: "Frontend" },
  { name: "Next.js", level: 86, category: "Frontend" },
  { name: "Flask", level: 84, category: "Backend" },
  { name: "PostgreSQL", level: 84, category: "Backend" },
  { name: "NumPy", level: 92, category: "Tools" },
  { name: "Pandas", level: 92, category: "Tools" },
  { name: "Git", level: 94, category: "Tools" },
  { name: "GitHub", level: 94, category: "Tools" },
  { name: "AWS", level: 80, category: "DevOps" },
];

export const skillCategories = [
  "AI & ML",
  "Languages",
  "Frontend",
  "Backend",
  "DevOps",
  "Tools",
] as const;
