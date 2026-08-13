import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "exp-1",
    company: "Anthropic",
    role: "Senior AI Research Engineer",
    location: "San Francisco, CA",
    startDate: "2024-03",
    endDate: null,
    description: [
      "Lead development of multimodal evaluation frameworks for next-generation AI systems",
      "Architected distributed training pipelines processing 10TB+ datasets daily",
      "Published internal research on alignment techniques adopted across 3 product teams",
    ],
    tech: ["Python", "PyTorch", "Ray", "Kubernetes", "Rust"],
  },
  {
    id: "exp-2",
    company: "Stanford AI Lab",
    role: "Research Fellow",
    location: "Stanford, CA",
    startDate: "2022-09",
    endDate: "2024-02",
    description: [
      "Researched efficient attention mechanisms for long-context language models",
      "Co-authored 2 papers accepted at NeurIPS and ICML",
      "Mentored 6 graduate students on deep learning research projects",
    ],
    tech: ["Python", "JAX", "Transformers", "CUDA"],
  },
  {
    id: "exp-3",
    company: "Scale AI",
    role: "ML Engineer",
    location: "San Francisco, CA",
    startDate: "2021-06",
    endDate: "2022-08",
    description: [
      "Built automated data labeling pipelines reducing annotation time by 60%",
      "Developed quality assurance models for computer vision datasets",
      "Collaborated with Fortune 500 clients on custom ML solutions",
    ],
    tech: ["Python", "TensorFlow", "AWS", "PostgreSQL"],
  },
  {
    id: "exp-4",
    company: "Google",
    role: "Software Engineering Intern",
    location: "Mountain View, CA",
    startDate: "2020-05",
    endDate: "2020-08",
    description: [
      "Contributed to TensorFlow Lite optimization for mobile deployment",
      "Implemented quantization-aware training for on-device inference",
    ],
    tech: ["C++", "Python", "TensorFlow", "Bazel"],
  },
];
