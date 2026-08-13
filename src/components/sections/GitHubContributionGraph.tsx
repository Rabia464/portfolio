"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

interface Contribution {
  date: string;
  count: number;
}

function getIntensity(count: number): string {
  if (count === 0) return "bg-muted";
  if (count <= 2) return "bg-primary/20";
  if (count <= 4) return "bg-primary/40";
  if (count <= 6) return "bg-primary/60";
  return "bg-primary";
}

export function GitHubContributionGraph() {
  const [contributions, setContributions] = useState<Contribution[]>([]);

  useEffect(() => {
    // Uses placeholder data; connect to GitHub GraphQL API for live data
    const days = 52 * 7;
    const data: Contribution[] = [];
    const now = new Date();

    for (let i = days; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split("T")[0],
        count: Math.floor(Math.random() * 8),
      });
    }
    setContributions(data);
  }, []);

  if (contributions.length === 0) return null;

  // Group by weeks (columns)
  const weeks: Contribution[][] = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  return (
    <Reveal>
      <div className="glass-card overflow-x-auto p-6">
        <p className="mb-4 text-sm font-medium text-muted-foreground">
          GitHub Contributions
        </p>
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.count} contributions`}
                  className={cn("h-3 w-3 rounded-sm", getIntensity(day.count))}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-1 text-xs text-muted-foreground">
          <span>Less</span>
          {[0, 2, 4, 6, 8].map((level) => (
            <div
              key={level}
              className={cn("h-3 w-3 rounded-sm", getIntensity(level))}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </Reveal>
  );
}
