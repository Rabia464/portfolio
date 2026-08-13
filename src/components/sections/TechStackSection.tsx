"use client";

import { techStack } from "@/data/techStack";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

const categories = Array.from(new Set(techStack.map((t) => t.category)));

export function TechStackSection() {
  return (
    <section id="tech-stack" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Tech Stack"
            title="Tools I work with"
            description="Technologies powering my projects and research."
          />
        </Reveal>

        <div className="space-y-8">
          {categories.map((category, catIndex) => (
            <Reveal key={category} delay={catIndex * 0.1}>
              <div>
                <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {techStack
                    .filter((t) => t.category === category)
                    .map((tech) => (
                      <Badge
                        key={tech.name}
                        variant="outline"
                        className="px-4 py-2 text-sm transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                      >
                        {tech.name}
                      </Badge>
                    ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
