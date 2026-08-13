import { NextResponse } from "next/server";

// Simple in-memory visitor counter (resets on server restart)
// For production, use Vercel KV or a database
let visitorCount = 1000;

export async function POST() {
  visitorCount += 1;
  return NextResponse.json({ count: visitorCount });
}

export async function GET() {
  return NextResponse.json({ count: visitorCount });
}
