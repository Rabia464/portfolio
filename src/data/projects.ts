import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "classify-gradeai",
    title: "Classify (GradeAI)",
    description:
      "Explainable, rubric-aware multimodal deep learning system for assisted academic grading.",
    longDescription:
      "An end-to-end local academic grading system that drafts rubrics, groups handwritten or typed student scripts, and marks answers criterion-by-criterion with quoted evidence and risk flags. Combines a local vision-language model (qwen3-vl:8b-instruct via Ollama) with a trained multimodal scoring model as an independent second opinion, plus FastAPI, React/TypeScript, and Excel/PDF export.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=500&fit=crop",
    tags: ["Multimodal AI", "Deep Learning", "EdTech"],
    techStack: ["Python", "PyTorch", "FastAPI", "React", "TypeScript", "Ollama"],
    github: "https://github.com/Hassan-Raza-Shaikh/Assignment-Grader-and-Evaluator",
    featured: true,
    year: 2026,
  },
  {
    id: "fixora",
    title: "Fixora",
    description:
      "Full-stack, AI-assisted hostel maintenance and complaint management platform for campus communities.",
    longDescription:
      "Fixora streamlines hostel ticket creation, automated category and priority triage, supervisor review and overrides, maintenance queue workflows, in-app notifications, and chronological audit trails. Built with Next.js 16, React 19, TypeScript, Zustand, Cloud Firestore, and a reference FastAPI + SQLAlchemy backend.",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=500&fit=crop",
    tags: ["Full-Stack", "AI Triage", "Next.js"],
    techStack: ["Next.js", "React", "TypeScript", "Firestore", "Zustand", "FastAPI"],
    github: "https://github.com/Rabia464/Fixora",
    live: "https://fixora-portal.vercel.app",
    featured: true,
    year: 2026,
  },
  {
    id: "cultural-heritage-kg",
    title: "Global Cultural Heritage Knowledge Graph",
    description:
      "Semantic knowledge graph and OWL ontology modeling global cultural heritage datasets in RDF.",
    longDescription:
      "Constructs a structured knowledge graph from the SCALE cultural heritage dataset (cuisine, landmarks, clothing, historical events, festivals, and sports). Includes Python data-cleaning and CSV-to-RDF conversion pipelines, an OWL TBox ontology modeled in Protégé, Turtle RDF triples, and GraphDB visualization.",
    image: "https://images.unsplash.com/photo-1564399580075-5dfe19c205f3?w=800&h=500&fit=crop",
    tags: ["Knowledge Graph", "Semantic Web", "Ontology"],
    techStack: ["Python", "OWL", "RDF", "GraphDB", "Protégé"],
    github: "https://github.com/Rabia464/Global-Cultural-Heritage-Knowledge-Graph",
    featured: true,
    year: 2026,
  },
  {
    id: "aiaas-cpu-gpu-scheduler",
    title: "AIaaS CPU-GPU Task Scheduler (Scheduler Lab)",
    description:
      "RL-based and heuristic CPU-GPU task scheduling simulator for AI-as-a-Service clusters, reproducing and improving on IEEE TNSM 2025.",
    longDescription:
      "CS311 Operating Systems group project evaluating CPU-GPU scheduling across preprocessing, training, and inference workloads on an 84-GPU, 128-CPU cluster using real timings from 17 neural networks (Tesla T4 & Xeon CPU). Rebuilt the UXP-RL scheduler from Lin et al. (IEEE TNSM 2025), improved it with Double DQN, Huber loss, and a freeze-preventing safety rule (cutting mean turnaround from 7,750 s to 1,529 s), and proposed the TYPE+SJF heuristic (1,493 s, ~5x faster than FCFS). Built across Python, an interactive browser simulator (Scheduler Lab), Pygame, and CloudSim Plus.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop",
    tags: ["Reinforcement Learning", "Operating Systems", "Simulation"],
    techStack: ["Python", "PyTorch", "Double DQN", "CloudSim Plus", "Pygame", "HTML/JS"],
    featured: true,
    year: 2026,
  },
  {
    id: "gitvision",
    title: "GitVision",
    description:
      "Full-stack GitHub analytics, repository snapshot, and developer activity tracking platform.",
    longDescription:
      "GitVision provides repository analytics, contributor insights, language breakdowns, activity logs, snapshots, comments, and backup management. Built with a Flask + PostgreSQL + Firebase Admin backend and a React + Vite frontend.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=500&fit=crop",
    tags: ["Developer Tools", "Analytics", "Full-Stack"],
    techStack: ["Python", "Flask", "PostgreSQL", "Firebase", "React", "Vite"],
    github: "https://github.com/Rabia464/GitVision",
    featured: false,
    year: 2026,
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description:
      "Collection of supervised and unsupervised machine learning experiments and notebooks in Python.",
    longDescription:
      "Hands-on machine learning implementations covering k-Nearest Neighbors (KNN), linear and logistic regression with scikit-learn, and exploratory data analysis across real-world datasets including heart disease, iris, fire risk, FIFA, and suicide rate data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["Machine Learning", "Data Science", "Notebooks"],
    techStack: ["Python", "Jupyter Notebook", "scikit-learn", "Pandas"],
    github: "https://github.com/Rabia464/Machine-Learning",
    featured: false,
    year: 2026,
  },
];

export const projectTags = [
  "All",
  ...Array.from(new Set(projects.flatMap((p) => p.techStack))).sort(),
];
