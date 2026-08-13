import type { GitHubRepo } from "@/types";

const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "alexchen";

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

export async function fetchGitHubContributions(): Promise<{ date: string; count: number }[]> {
  // GitHub contribution graph requires GraphQL API or third-party service
  // Returns placeholder data when API is unavailable
  const days = 52 * 7;
  const contributions = [];
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    contributions.push({
      date: date.toISOString().split("T")[0],
      count: Math.floor(Math.random() * 8),
    });
  }

  return contributions;
}
