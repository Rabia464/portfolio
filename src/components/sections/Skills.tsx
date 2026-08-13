"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills, skillCategories } from "@/data/skills";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [inView, setInView] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      onViewportEnter={() => setInView(true)}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <Progress value={inView ? level : 0} className="h-2" />
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Skills"
            title="Technical expertise"
            description="Proficiency across AI, languages, and full-stack development."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Tabs defaultValue="AI & ML" className="w-full">
            <TabsList className="mb-8 flex h-auto flex-wrap gap-1 bg-transparent p-0">
              {skillCategories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className={cn(
                    "rounded-full border border-transparent px-4 py-2 data-[state=active]:border-primary/20 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                  )}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>

            {skillCategories.map((cat) => (
              <TabsContent key={cat} value={cat}>
                <div className="grid gap-6 sm:grid-cols-2">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill, i) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={i * 0.05}
                      />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
