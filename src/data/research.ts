import type { Research } from "@/types";

export const research: Research[] = [
  {
    id: "res-1",
    title: "Efficient Sparse Attention Mechanisms",
    institution: "Stanford AI Lab",
    period: "2022 — 2024",
    description:
      "Developed novel sparse attention patterns that reduce transformer compute by 4× while maintaining 98% of full attention performance on long-context tasks.",
    focus: ["Transformers", "Efficiency", "Long Context"],
  },
  {
    id: "res-2",
    title: "Multimodal Foundation Model Evaluation",
    institution: "Anthropic",
    period: "2024 — Present",
    description:
      "Designing comprehensive evaluation suites for vision-language models, focusing on robustness, fairness, and real-world deployment scenarios.",
    focus: ["Multimodal AI", "Evaluation", "Safety"],
  },
  {
    id: "res-3",
    title: "Self-Supervised Visual Representation Learning",
    institution: "BAIR Lab, UC Berkeley",
    period: "2019 — 2020",
    description:
      "Explored contrastive learning methods for learning transferable visual features without labeled data, achieving competitive ImageNet linear probe results.",
    focus: ["Self-Supervision", "Computer Vision", "Contrastive Learning"],
  },
];
