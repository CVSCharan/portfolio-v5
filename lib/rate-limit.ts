import { createHash } from "node:crypto";

/**
 * Rate limiter with an Upstash Redis backend when configured, falling back
 * to a bounded in-memory bucket for local/dev.
 *
 * Env: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN
 */

interface Bucket {
  count: number;
  expiresAt: number;
}

const memoryBuckets = new Map<string, Bucket>();
const MAX_MEMORY_KEYS = 5000;
const memoryPrefix = "mem:";

function pruneMemory(now: number) {
  if (memoryBuckets.size <= MAX_MEMORY_KEYS) return;
  for (const [key, bucket] of memoryBuckets) {
    if (bucket.expiresAt <= now) memoryBuckets.delete(key);
  }
  // Still full: drop oldest insertions (Map preserves insertion order).
  while (memoryBuckets.size > MAX_MEMORY_KEYS * 0.9) {
    const oldest = memoryBuckets.keys().next().value;
    if (oldest === undefined) break;
    memoryBuckets.delete(oldest);
  }
}

async function upstashIncr(key: string, windowMs: number): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, windowMs, "NX"],
      ]),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number; error?: string }>;
    const count = data?.[0]?.result;
    return typeof count === "number" ? count : null;
  } catch {
    // Redis unreachable: fall back to memory rather than failing the request.
    return null;
  }
}

export function clientKey(ip: string, userAgent: string | null): string {
  const hash = createHash("sha256")
    .update(`${ip}|${userAgent ?? ""}`)
    .digest("hex")
    .slice(0, 32);
  return hash;
}

export async function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<{ ok: boolean; remaining: number }> {
  const count = await upstashIncr(`rl:${key}`, windowMs);
  if (count !== null) {
    return { ok: count <= limit, remaining: Math.max(0, limit - count) };
  }

  const now = Date.now();
  const bucketKey = memoryPrefix + key;
  const existing = memoryBuckets.get(bucketKey);
  if (existing && existing.expiresAt > now) {
    existing.count += 1;
    return { ok: existing.count <= limit, remaining: Math.max(0, limit - existing.count) };
  }

  memoryBuckets.delete(bucketKey);
  memoryBuckets.set(bucketKey, { count: 1, expiresAt: now + windowMs });
  pruneMemory(now);
  return { ok: true, remaining: limit - 1 };
}
