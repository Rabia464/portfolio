import type { Publication } from "@/types";

export const publications: Publication[] = [
  {
    id: "pub-1",
    title: "SparseFormer: Linear-Time Attention for Million-Token Contexts",
    authors: "A. Chen, M. Johnson, S. Lee",
    venue: "NeurIPS 2023",
    year: 2023,
    url: "https://arxiv.org",
    doi: "10.1234/example.2023",
  },
  {
    id: "pub-2",
    title: "Robust Multimodal Evaluation Under Distribution Shift",
    authors: "A. Chen, K. Patel, R. Williams",
    venue: "ICML 2024",
    year: 2024,
    url: "https://arxiv.org",
  },
  {
    id: "pub-3",
    title: "Contrastive Visual Pre-training at Scale",
    authors: "A. Chen, D. Kim, et al.",
    venue: "CVPR 2021 Workshop",
    year: 2021,
    url: "https://arxiv.org",
  },
];
