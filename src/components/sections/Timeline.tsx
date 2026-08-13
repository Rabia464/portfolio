"use client";

import { timeline } from "@/data/timeline";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

const typeColors = {
  work: "bg-blue-500",
  education: "bg-emerald-500",
  achievement: "bg-amber-500",
  project: "bg-purple-500",
};

export function Timeline() {
  return (
    <section id="timeline" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Timeline"
            title="My journey"
            description="Key milestones in my career and education."
          />
        </Reveal>

        <div className="relative mx-auto max-w-2xl">
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px" />

          {timeline.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.06}>
              <div
                className={cn(
                  "relative mb-8 flex items-start gap-6 md:gap-0",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                <div className="hidden flex-1 md:block" />
                <div
                  className={cn(
                    "absolute left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full md:left-1/2",
                    typeColors[event.type]
                  )}
                />
                <div
                  className={cn(
                    "ml-10 flex-1 md:ml-0",
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  )}
                >
                  <div className="glass-card inline-block p-5">
                    <span className="text-xs font-medium uppercase tracking-widest text-primary">
                      {event.date}
                    </span>
                    <h3 className="mt-1 font-semibold">{event.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {event.description}
                    </p>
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
