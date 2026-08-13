"use client";

import { useEffect, useState } from "react";
import { Github, Star, GitFork } from "lucide-react";
import type { GitHubRepo } from "@/types";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data.slice(0, 6));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card h-32 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (repos.length === 0) return null;

  return (
    <section id="github" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="GitHub"
            title="Latest repositories"
            description="Recently updated open source projects."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, index) => (
            <Reveal key={repo.id} delay={index * 0.05}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group block p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-muted-foreground" />
                  <h3 className="font-semibold transition-colors group-hover:text-primary">
                    {repo.name}
                  </h3>
                </div>
                {repo.description && (
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {repo.description}
                  </p>
                )}
                <div className="mt-4 flex items-center gap-4">
                  {repo.language && (
                    <Badge variant="outline" className="text-xs">
                      {repo.language}
                    </Badge>
                  )}
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <GitFork className="h-3 w-3" />
                    Updated
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
