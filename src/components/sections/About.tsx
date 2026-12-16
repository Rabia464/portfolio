"use client";

import { MapPin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="About"
            title="Crafting intelligence with purpose"
            description="Where research meets production-grade engineering."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>{profile.bio}</p>
              <p>
                My work spans deep learning, computer vision, RAG, and full-stack
                product engineering — from multimodal grading systems and semantic
                knowledge graphs to AI-assisted campus platforms.
              </p>
              <p>
                Outside of coursework and building projects, I serve as a Core Team
                Member at AWS, an Agentic AI Ambassador at Mindhyve.ai, and Society
                Head of the AIAA GIKI Chapter.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="glass-card space-y-6 p-8">
              <h3 className="font-display text-lg font-semibold">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors hover:text-primary"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: "Degree", value: "BS AI" },
                    { label: "Projects Built", value: "6+" },
                    { label: "Certifications", value: "4" },
                    { label: "Leadership Roles", value: "3" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
