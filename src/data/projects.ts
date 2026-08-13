import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "neural-vision",
    title: "NeuralVision",
    description:
      "Real-time computer vision pipeline for industrial quality inspection with 99.2% accuracy.",
    longDescription:
      "NeuralVision is a production-grade computer vision system deployed across 12 manufacturing facilities. It combines custom YOLOv8 fine-tuning with edge deployment on NVIDIA Jetson devices, processing 2M+ frames daily with sub-50ms latency.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=500&fit=crop",
    tags: ["Computer Vision", "Edge AI", "Production"],
    techStack: ["Python", "PyTorch", "OpenCV", "Docker", "TensorRT"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    year: 2025,
  },
  {
    id: "lexis-nlp",
    title: "Lexis",
    description:
      "Multilingual legal document analysis platform powered by fine-tuned transformer models.",
    longDescription:
      "Lexis processes legal contracts in 14 languages, extracting clauses, obligations, and risk factors. Built with a RAG architecture over 500K annotated documents, achieving state-of-the-art F1 scores on LegalBench benchmarks.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&fit=crop",
    tags: ["NLP", "Legal Tech", "RAG"],
    techStack: ["Python", "Transformers", "LangChain", "FastAPI", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    year: 2025,
  },
  {
    id: "atlas-dashboard",
    title: "Atlas Dashboard",
    description:
      "Premium analytics dashboard for ML experiment tracking with real-time metrics visualization.",
    longDescription:
      "Atlas provides researchers and ML engineers a unified view of experiments, model versions, and deployment metrics. Features custom D3 visualizations, webhook integrations, and team collaboration tools.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["Dashboard", "ML Ops", "Analytics"],
    techStack: ["Next.js", "TypeScript", "D3.js", "Prisma", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    year: 2024,
  },
  {
    id: "synapse-chat",
    title: "Synapse",
    description:
      "Context-aware AI assistant with persistent memory and tool-use capabilities.",
    longDescription:
      "Synapse is a conversational AI platform that maintains long-term user context across sessions. Implements a novel memory retrieval system combining vector search with structured knowledge graphs.",
    image: "https://images.unsplash.com/photo-1677446854510-0357a6422c38?w=800&h=500&fit=crop",
    tags: ["AI Assistant", "LLM", "Memory"],
    techStack: ["Python", "OpenAI", "Pinecone", "React", "WebSocket"],
    github: "https://github.com",
    featured: false,
    year: 2024,
  },
  {
    id: "pixel-forge",
    title: "PixelForge",
    description:
      "Generative design tool for creating brand assets using diffusion models.",
    longDescription:
      "PixelForge enables designers to generate on-brand visual assets through fine-tuned Stable Diffusion models. Includes style transfer, batch generation, and Figma plugin integration.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    tags: ["Generative AI", "Design", "Creative"],
    techStack: ["Python", "Diffusers", "React", "Figma API"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    year: 2024,
  },
  {
    id: "quantum-sim",
    title: "QuantumSim",
    description:
      "Interactive quantum circuit simulator with GPU-accelerated state vector computation.",
    longDescription:
      "Educational quantum computing platform supporting up to 20 qubits with real-time visualization. Used by 3 universities in their quantum computing curricula.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop",
    tags: ["Quantum", "Simulation", "Education"],
    techStack: ["C++", "CUDA", "WebAssembly", "Three.js"],
    github: "https://github.com",
    featured: false,
    year: 2023,
  },
];

export const projectTags = [
  "All",
  ...Array.from(new Set(projects.flatMap((p) => p.techStack))).sort(),
];
