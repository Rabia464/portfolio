import type { Research } from "@/types";

export const research: Research[] = [
  {
    id: "res-1",
    title: "Explainable Multimodal Deep Learning for Automated Grading",
    institution: "GIKI — Classify (GradeAI)",
    period: "2026 — Present",
    description:
      "Investigating rubric-aware, criterion-by-criterion evaluation of handwritten and typed student scripts by pairing local vision-language models (qwen3-vl:8b-instruct) with an independent multimodal scoring model, quoted evidence, and uncertainty risk flags.",
    focus: ["Multimodal AI", "Vision-Language Models", "Explainability"],
  },
  {
    id: "res-2",
    title: "RL & Heuristic CPU-GPU Scheduling for AI-as-a-Service Clusters",
    institution: "GIKI — Operating Systems Research Project",
    period: "2026",
    description:
      "Reproduced and improved UXP-RL (Lin et al., IEEE TNSM 2025) across 84-GPU, 128-CPU cluster workloads using Double DQN, Huber loss, and a freeze-preventing safety rule, reducing mean turnaround from 7,750 s to 1,529 s alongside a TYPE+SJF heuristic (1,493 s).",
    focus: ["Reinforcement Learning", "Double DQN", "Systems & Scheduling"],
  },
  {
    id: "res-3",
    title: "Semantic Knowledge Graphs & OWL Ontologies",
    institution: "GIKI — Global Cultural Heritage KG",
    period: "2026",
    description:
      "Designed an OWL TBox ontology and Python CSV-to-RDF conversion pipeline modeling global cultural heritage entities (cuisine, landmarks, festivals, and historical events) in Turtle RDF triples and GraphDB.",
    focus: ["Knowledge Graphs", "OWL / RDF", "Semantic Web"],
  },
];
