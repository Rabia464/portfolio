import type { Education } from "@/types";

export const education: Education[] = [
  {
    id: "edu-1",
    institution: "Stanford University",
    degree: "M.S.",
    field: "Computer Science — Artificial Intelligence",
    startDate: "2020",
    endDate: "2022",
    gpa: "3.95/4.0",
    highlights: [
      "Thesis: Efficient Sparse Attention for Long-Context Transformers",
      "Graduate Research Assistant — NLP Group",
      "Teaching Assistant — CS229 Machine Learning",
    ],
  },
  {
    id: "edu-2",
    institution: "UC Berkeley",
    degree: "B.S.",
    field: "Electrical Engineering & Computer Science",
    startDate: "2016",
    endDate: "2020",
    gpa: "3.92/4.0",
    highlights: [
      "Summa Cum Laude, Regents' Scholar",
      "President — AI Student Association",
      "Undergraduate Research — BAIR Lab",
    ],
  },
];
