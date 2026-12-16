import type { GitHubRepo } from "@/types";

export const GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "Rabia464";

export interface GitHubContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionsResponse {
  username: string;
  total: number;
  contributions: GitHubContribution[];
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchGitHubContributions(): Promise<GitHubContributionsResponse> {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: {
          "User-Agent": "portfolio-app",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return { username: GITHUB_USERNAME, total: 0, contributions: [] };
    }

    const html = await res.text();

    // Parse tooltip counts keyed by component id
    const countById = new Map<string, number>();
    const tooltipRegex =
      /<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
    let tipMatch: RegExpExecArray | null;
    while ((tipMatch = tooltipRegex.exec(html)) !== null) {
      const id = tipMatch[1];
      const text = tipMatch[2].trim();
      const numMatch = text.match(/^(\d+)\s+contribution/);
      countById.set(id, numMatch ? parseInt(numMatch[1], 10) : 0);
    }

    // Parse each day cell (date, id, level)
    const contributions: GitHubContribution[] = [];
    const cellRegex =
      /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-[^"]+)"[^>]*data-level="([0-4])"[^>]*>/g;
    let cellMatch: RegExpExecArray | null;
    while ((cellMatch = cellRegex.exec(html)) !== null) {
      const date = cellMatch[1];
      const id = cellMatch[2];
      const level = parseInt(cellMatch[3], 10) as 0 | 1 | 2 | 3 | 4;
      const fallbackCount = level === 0 ? 0 : level * 2;
      const count = countById.get(id) ?? fallbackCount;
      contributions.push({ date, count, level });
    }

    contributions.sort((a, b) => a.date.localeCompare(b.date));
    const total = contributions.reduce((sum, day) => sum + day.count, 0);

    return {
      username: GITHUB_USERNAME,
      total,
      contributions,
    };
  } catch {
    return { username: GITHUB_USERNAME, total: 0, contributions: [] };
  }
}
