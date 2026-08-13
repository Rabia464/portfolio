"use client";

import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Experience"
            title="Where I've made impact"
            description="Building AI systems at scale across research labs and industry."
          />
        </Reveal>

        <div className="relative space-y-8">
          <div className="absolute left-[19px] top-2 hidden h-[calc(100%-2rem)] w-px bg-border md:block" />

          {experience.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.1}>
              <div className="relative flex gap-6 md:gap-8">
                <div className="relative z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background shadow-sm md:flex">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>

                <div className="glass-card flex-1 p-6 transition-all duration-300 hover:shadow-xl md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold">{exp.role}</h3>
                      <p className="mt-1 text-primary">{exp.company}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {exp.location}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {formatDate(exp.startDate)} —{" "}
                      {exp.endDate ? formatDate(exp.endDate) : "Present"}
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-muted-foreground before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-primary/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <Badge key={t} variant="outline" className="text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
