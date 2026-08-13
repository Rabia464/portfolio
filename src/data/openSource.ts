import type { OpenSourceContribution } from "@/types";

export const openSource: OpenSourceContribution[] = [
  {
    id: "oss-1",
    repo: "huggingface/transformers",
    description: "Contributed flash attention integration and memory optimization patches",
    url: "https://github.com/huggingface/transformers",
    stars: 130000,
    language: "Python",
  },
  {
    id: "oss-2",
    repo: "vercel/next.js",
    description: "Fixed edge runtime compatibility issues for AI streaming routes",
    url: "https://github.com/vercel/next.js",
    stars: 120000,
    language: "TypeScript",
  },
  {
    id: "oss-3",
    repo: "langchain-ai/langchain",
    description: "Added custom retriever for hybrid search with metadata filtering",
    url: "https://github.com/langchain-ai/langchain",
    stars: 90000,
    language: "Python",
  },
  {
    id: "oss-4",
    repo: "alexchen/sparse-attention",
    description: "Open-source implementation of SparseFormer attention mechanism",
    url: "https://github.com",
    stars: 2400,
    language: "Python",
  },
];
