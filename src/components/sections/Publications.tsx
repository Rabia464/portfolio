"use client";

import { ExternalLink } from "lucide-react";
import { publications } from "@/data/publications";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function Publications() {
  return (
    <section id="publications" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Publications"
            title="Peer-reviewed research"
            description="Contributions to the academic community."
          />
        </Reveal>

        <div className="space-y-4">
          {publications.map((pub, index) => (
            <Reveal key={pub.id} delay={index * 0.08}>
              <div className="glass-card group flex flex-col gap-4 p-6 transition-all duration-300 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-primary">
                    {pub.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{pub.authors}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{pub.venue}</Badge>
                    <span className="text-sm text-muted-foreground">{pub.year}</span>
                  </div>
                </div>
                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-2 text-sm text-primary transition-opacity hover:opacity-80"
                  >
                    Read Paper
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
