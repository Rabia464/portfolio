"use client";

import { Award } from "lucide-react";
import { achievements } from "@/data/achievements";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Achievements"
            title="Recognition & awards"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <div className="glass-card flex gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{item.title}</h3>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-primary">{item.organization}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
