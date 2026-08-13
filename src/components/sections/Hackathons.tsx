"use client";

import { Trophy } from "lucide-react";
import { hackathons } from "@/data/hackathons";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function Hackathons() {
  return (
    <section id="hackathons" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Hackathons"
            title="Built under pressure"
            description="48-hour sprints that became real products."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {hackathons.map((hack, index) => (
            <Reveal key={hack.id} delay={index * 0.1}>
              <div className="glass-card flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <Trophy className="h-6 w-6 text-primary" />
                  <Badge variant="gradient">{hack.placement}</Badge>
                </div>
                <h3 className="font-display text-lg font-semibold">{hack.project}</h3>
                <p className="mt-1 text-sm text-primary">{hack.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{hack.date}</p>
                <p className="mt-4 flex-1 text-sm text-muted-foreground">
                  {hack.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hack.tech.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">
                      {t}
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
