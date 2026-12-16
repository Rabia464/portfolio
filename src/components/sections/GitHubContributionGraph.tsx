"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";
import type { GitHubContribution } from "@/lib/github";

function getLevelClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return "bg-muted";
    case 1:
      return "bg-primary/25";
    case 2:
      return "bg-primary/50";
    case 3:
      return "bg-primary/75";
    case 4:
      return "bg-primary";
  }
}

export function GitHubContributionGraph() {
  const [contributions, setContributions] = useState<GitHubContribution[]>([]);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetch("/api/github/contributions")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.contributions)) {
          setContributions(data.contributions);
          setTotal(data.total ?? 0);
        }
      })
      .catch(() => {});
  }, []);

  if (contributions.length === 0) return null;

  const weeks: GitHubContribution[][] = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  return (
    <Reveal>
      <div className="glass-card overflow-x-auto p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            GitHub Contributions
          </p>
          <p className="text-xs text-muted-foreground">
            {total.toLocaleString()} in the last year
          </p>
        </div>
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                  className={cn(
                    "h-3 w-3 rounded-sm transition-transform hover:scale-125",
                    getLevelClass(day.level)
                  )}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-1 text-xs text-muted-foreground">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <div
              key={level}
              className={cn("h-3 w-3 rounded-sm", getLevelClass(level))}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </Reveal>
  );
}
