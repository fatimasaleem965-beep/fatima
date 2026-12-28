import { type NextRequest, NextResponse } from "next/server";
import { getVoteIds } from "@/data";
import { redis, redisReady } from "@/lib/redis";

/**
 * GET  -> { live, counts }           shared totals for every piece
 * POST { id, voted, visitor } -> { count }
 *
 * Each piece keeps a set of anonymous visitor ids, so voting twice from one
 * browser counts once. With no database connected, `live` is false and the
 * site falls back to the reader's own vote.
 */

export const dynamic = "force-dynamic";

const MAX_CHANGES_PER_MINUTE = 30;
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const key = (id: string) => `votes:${id}`;

export async function GET() {
  if (!redisReady) return NextResponse.json({ live: false, counts: {} });
  try {
    const ids = getVoteIds();
    const results = await redis(ids.map((id) => ["SCARD", key(id)]));
    const counts = Object.fromEntries(ids.map((id, i) => [id, Number(results[i]) || 0]));
    return NextResponse.json({ live: true, counts });
  } catch (error) {
    console.error("Could not read votes:", error);
    return NextResponse.json({ live: false, counts: {} });
  }
}

export async function POST(request: NextRequest) {
  if (!redisReady)
    return NextResponse.json({ error: "No vote database is connected." }, { status: 503 });

  const body = (await request.json().catch(() => null)) as {
    id?: unknown;
    voted?: unknown;
    visitor?: unknown;
  } | null;
  const { id, voted, visitor } = body ?? {};
  if (
    typeof id !== "string" ||
    !getVoteIds().includes(id) ||
    typeof voted !== "boolean" ||
    typeof visitor !== "string" ||
    !UUID.test(visitor)
  )
    return NextResponse.json({ error: "That vote was not understood." }, { status: 400 });

  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const limit = `votes:limit:${ip}:${Math.floor(Date.now() / 60_000)}`;
    const [used] = await redis([
      ["INCR", limit],
      ["EXPIRE", limit, 120],
    ]);
    if (Number(used) > MAX_CHANGES_PER_MINUTE)
      return NextResponse.json({ error: "Too many votes at once." }, { status: 429 });

    const [, count] = await redis([
      [voted ? "SADD" : "SREM", key(id), visitor],
      ["SCARD", key(id)],
    ]);
    return NextResponse.json({ count: Number(count) || 0 });
  } catch (error) {
    console.error("Could not save a vote:", error);
    return NextResponse.json({ error: "The vote could not be saved." }, { status: 502 });
  }
}
