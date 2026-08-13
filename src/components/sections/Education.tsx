"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Education"
            title="Academic foundation"
            description="Formal training in computer science and artificial intelligence."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.1}>
              <div className="glass-card group h-full p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>

                <Badge variant="secondary" className="mb-3">
                  {edu.startDate} — {edu.endDate}
                </Badge>

                <h3 className="font-display text-xl font-semibold">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="mt-1 text-primary">{edu.institution}</p>
                {edu.gpa && (
                  <p className="mt-2 text-sm text-muted-foreground">GPA: {edu.gpa}</p>
                )}

                <ul className="mt-4 space-y-2">
                  {edu.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground before:mr-2 before:text-primary before:content-['•']"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
