"use client";

import { Users } from "lucide-react";
import { leadership } from "@/data/leadership";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function Leadership() {
  return (
    <section id="leadership" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Leadership"
            title="Leading communities"
            description="Building teams and mentoring the next generation."
          />
        </Reveal>

        <div className="space-y-6">
          {leadership.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <div className="glass-card flex gap-6 p-8 transition-all duration-300 hover:shadow-lg">
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 sm:flex">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                    <Badge variant="secondary">{item.period}</Badge>
                  </div>
                  <p className="mt-1 text-primary">{item.organization}</p>
                  <p className="mt-3 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
