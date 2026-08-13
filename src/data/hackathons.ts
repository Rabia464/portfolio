import type { Hackathon } from "@/types";

export const hackathons: Hackathon[] = [
  {
    id: "hack-1",
    name: "TechCrunch Disrupt Hackathon",
    placement: "1st Place",
    date: "2022",
    project: "SignSpeak",
    description:
      "Real-time American Sign Language translation using MediaPipe and custom transformer models.",
    tech: ["Python", "MediaPipe", "React", "WebRTC"],
  },
  {
    id: "hack-2",
    name: "TreeHacks",
    placement: "Best AI Track",
    date: "2021",
    project: "MedLens",
    description:
      "AI-powered medical image analysis tool for early disease detection in underserved communities.",
    tech: ["PyTorch", "FastAPI", "React Native"],
  },
  {
    id: "hack-3",
    name: "CalHacks",
    placement: "2nd Place",
    date: "2020",
    project: "EcoTrack",
    description:
      "Carbon footprint tracker with personalized sustainability recommendations using NLP.",
    tech: ["Python", "spaCy", "Next.js"],
  },
];
