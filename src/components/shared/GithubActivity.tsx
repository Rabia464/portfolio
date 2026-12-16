"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { GitHubContribution } from "@/lib/github";

function getLevelClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return "bg-muted/70";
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

export function GithubActivity() {
  const [contributions, setContributions] = useState<GitHubContribution[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [username, setUsername] = useState<string>("Rabia464");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github/contributions")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data?.contributions) && data.contributions.length > 0) {
          setContributions(data.contributions);
          setTotal(data.total ?? 0);
          if (data.username) setUsername(data.username);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const weeks: GitHubContribution[][] = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  return (
    <motion.div
      variants={fadeInUp}
      className="mt-10 overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-6 shadow-lg backdrop-blur-md"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
        >
          <Github className="h-3.5 w-3.5" />@{username}
        </a>
        {!loading && !error && (
          <span>{total.toLocaleString()} contributions in the last year</span>
        )}
      </div>

      {loading ? (
        <div className="h-[104px] w-full animate-pulse rounded-lg bg-muted/40" />
      ) : error ? (
        <p className="py-6 text-center text-xs text-muted-foreground">
          Unable to load GitHub contributions right now.{" "}
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4"
          >
            View on GitHub
          </a>
        </p>
      ) : (
        <>
          <div className="flex justify-center overflow-x-auto pb-2">
            <div className="flex gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                      className={cn(
                        "h-[11px] w-[11px] rounded-[2px] transition-transform hover:scale-125",
                        getLevelClass(day.level)
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground">
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((level) => (
              <div
                key={level}
                className={cn("h-2.5 w-2.5 rounded-[2px]", getLevelClass(level))}
              />
            ))}
            <span>More</span>
          </div>
        </>
      )}
    </motion.div>
  );
}
