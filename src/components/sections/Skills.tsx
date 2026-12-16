"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Layout,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  Layers,
  Cpu,
} from "lucide-react";
import { skills, skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const categoryIcons: Record<SkillCategory, typeof Brain> = {
  "AI & ML": Brain,
  Languages: Code2,
  Frontend: Layout,
  Backend: Database,
  DevOps: Cloud,
  Tools: Wrench,
};

const domainHighlights = [
  {
    icon: Cpu,
    title: "AI, Deep Learning & RL",
    summary:
      "Multimodal VLMs, Double DQN scheduling, supervised/unsupervised ML, and explainable grading.",
    badges: ["PyTorch", "Ollama", "scikit-learn", "Double DQN"],
  },
  {
    icon: Layers,
    title: "Full-Stack Engineering",
    summary:
      "End-to-end web apps with typed APIs, role-based workflows, and real-time dashboards.",
    badges: ["Next.js", "React", "FastAPI", "Flask"],
  },
  {
    icon: Sparkles,
    title: "Data & Semantic Systems",
    summary:
      "OWL ontologies, RDF knowledge graphs, relational/NoSQL databases, and reproducible pipelines.",
    badges: ["PostgreSQL", "Firestore", "OWL / RDF", "GraphDB"],
  },
];

function getTier(level: number): { label: string; className: string } {
  if (level >= 90) {
    return {
      label: "Expert",
      className: "border-primary/30 bg-primary/10 text-primary",
    };
  }
  if (level >= 80) {
    return {
      label: "Advanced",
      className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
    };
  }
  return {
    label: "Proficient",
    className: "border-border bg-muted/50 text-muted-foreground",
  };
}

function SkillCard({
  name,
  level,
  category,
  delay,
}: {
  name: string;
  level: number;
  category: SkillCategory;
  delay: number;
}) {
  const [inView, setInView] = useState(false);
  const Icon = categoryIcons[category];
  const tier = getTier(level);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.35 }}
      onViewportEnter={() => setInView(true)}
      className="glass-card group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">{name}</h3>
            <p className="text-xs text-muted-foreground">{category}</p>
          </div>
        </div>
        <Badge variant="outline" className={cn("text-[11px]", tier.className)}>
          {tier.label}
        </Badge>
      </div>

      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Proficiency</span>
          <span className="font-mono font-medium text-foreground">{level}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted/80">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: inView ? `${level}%` : "0%" }}
            transition={{ duration: 0.8, delay: delay + 0.1, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-primary/70 via-primary to-primary/90"
          />
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const allTabs = ["All", ...skillCategories] as const;

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Skills"
            title="Technical expertise"
            description="Proficiency across AI, reinforcement learning, semantic web, and full-stack development."
          />
        </Reveal>

        <div className="mb-12 grid gap-4 md:grid-cols-3">
          {domainHighlights.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <Reveal key={domain.title} delay={idx * 0.08}>
                <div className="glass-card flex h-full flex-col justify-between p-5 transition-all duration-300 hover:border-primary/25">
                  <div>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold tracking-tight">{domain.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {domain.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="secondary"
                        className="text-[11px] font-normal"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="mb-8 flex h-auto flex-wrap gap-1.5 bg-transparent p-0">
              {allTabs.map((cat) => {
                const Icon =
                  cat === "All" ? Sparkles : categoryIcons[cat as SkillCategory];
                return (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-xs font-medium transition-all data-[state=active]:border-primary/30 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {cat}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {allTabs.map((cat) => {
              const filtered =
                cat === "All"
                  ? skills
                  : skills.filter((s) => s.category === cat);
              return (
                <TabsContent key={cat} value={cat}>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((skill, i) => (
                      <SkillCard
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        category={skill.category}
                        delay={i * 0.04}
                      />
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
