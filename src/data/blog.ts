import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "sparse-attention-explained",
    title: "Sparse Attention Explained: Making Transformers Scale",
    excerpt:
      "A deep dive into how sparse attention patterns can reduce compute costs while preserving model quality for long-context applications.",
    date: "2024-11-15",
    readTime: "8 min read",
    tags: ["AI", "Transformers", "Research"],
    featured: true,
  },
  {
    slug: "production-ml-lessons",
    title: "10 Lessons from Deploying ML Models to Production",
    excerpt:
      "Hard-won insights from shipping AI systems that serve millions of requests — monitoring, drift detection, and rollback strategies.",
    date: "2024-09-02",
    readTime: "12 min read",
    tags: ["MLOps", "Engineering", "Production"],
    featured: true,
  },
  {
    slug: "building-with-nextjs-15",
    title: "Building Premium UIs with Next.js 15 and Framer Motion",
    excerpt:
      "How to create award-worthy web experiences with modern React patterns, intentional motion, and performance-first architecture.",
    date: "2024-07-20",
    readTime: "6 min read",
    tags: ["Frontend", "Next.js", "Design"],
    featured: false,
  },
];
