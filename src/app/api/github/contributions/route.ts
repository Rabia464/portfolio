import { fetchGitHubContributions } from "@/lib/github";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await fetchGitHubContributions();
  return NextResponse.json(data);
}
