// Fixed-window, in-memory rate limiter.
//
// Counts live in this server process only: they reset on restart, and each
// serverless instance keeps its own. That's enough to blunt a single client
// hammering an endpoint, but it is not a hard global cap — use the host's
// firewall for that.

// Bounds memory if a caller rotates through many keys.
const MAX_KEYS = 10_000;

export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const windows = new Map<string, { count: number; resetAt: number }>();

  /** Records a hit for `key`. Returns 0 if it's allowed, otherwise the number
   * of seconds until the caller may retry. */
  return function hit(key: string, now: number = Date.now()): number {
    let entry = windows.get(key);

    if (!entry || now >= entry.resetAt) {
      windows.delete(key);
      if (windows.size >= MAX_KEYS) {
        // Maps iterate in insertion order, so this drops the oldest window.
        windows.delete(windows.keys().next().value!);
      }
      entry = { count: 0, resetAt: now + windowMs };
      windows.set(key, entry);
    }

    if (entry.count >= limit) {
      return Math.ceil((entry.resetAt - now) / 1000);
    }
    entry.count++;
    return 0;
  };
}

/** Best-effort client IP. Vercel overwrites these headers, so they can be
 * trusted there; behind any other host, make sure the proxy does the same. */
export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
