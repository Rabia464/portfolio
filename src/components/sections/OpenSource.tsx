"use client";

import { ExternalLink, GitFork, Star } from "lucide-react";
import { openSource } from "@/data/openSource";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function OpenSource() {
  return (
    <section id="open-source" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Open Source"
            title="Community contributions"
            description="Giving back to the tools that power my work."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {openSource.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group block p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold transition-colors group-hover:text-primary">
                      {item.repo}
                    </h3>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {item.language}
                    </Badge>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                {item.stars && (
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {item.stars.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      Contributed
                    </span>
                  </div>
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
