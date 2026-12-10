/**
 * Fixed-window in-memory rate limiter.
 *
 * On serverless platforms each instance keeps its own memory, so this is a
 * best-effort guard against bursts, not a global quota. Swap the store for
 * Redis/Upstash if a hard limit is ever needed.
 */
export type RateLimiter = {
  check(key: string, now?: number): { allowed: boolean; remaining: number; resetAt: number };
};

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }): RateLimiter {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return {
    check(key, now = Date.now()) {
      const entry = hits.get(key);

      if (!entry || entry.resetAt <= now) {
        const resetAt = now + windowMs;
        hits.set(key, { count: 1, resetAt });
        if (hits.size > 5000) {
          for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        }
        return { allowed: true, remaining: limit - 1, resetAt };
      }

      if (entry.count >= limit) {
        return { allowed: false, remaining: 0, resetAt: entry.resetAt };
      }

      entry.count += 1;
      return { allowed: true, remaining: limit - entry.count, resetAt: entry.resetAt };
    },
  };
}
