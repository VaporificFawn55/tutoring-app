import { describe, test, expect } from "vitest";
import { createRateLimiter, clientIp } from "./rateLimit";

describe("createRateLimiter", () => {
  test("allows up to the limit, then reports seconds until retry", () => {
    const hit = createRateLimiter({ limit: 2, windowMs: 60_000 });
    expect(hit("a", 0)).toBe(0);
    expect(hit("a", 1_000)).toBe(0);
    expect(hit("a", 15_000)).toBe(45);
  });

  test("allows again once the window ends", () => {
    const hit = createRateLimiter({ limit: 1, windowMs: 60_000 });
    hit("a", 0);
    expect(hit("a", 59_999)).toBe(1);
    expect(hit("a", 60_000)).toBe(0);
  });

  test("counts each key separately", () => {
    const hit = createRateLimiter({ limit: 1, windowMs: 60_000 });
    hit("a", 0);
    expect(hit("b", 0)).toBe(0);
  });
});

describe("clientIp", () => {
  const ip = (headers: Record<string, string>) =>
    clientIp(new Request("http://localhost", { headers }));

  test("takes the first x-forwarded-for entry", () => {
    expect(ip({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" })).toBe("1.2.3.4");
  });

  test("falls back to x-real-ip, then 'unknown'", () => {
    expect(ip({ "x-real-ip": "5.6.7.8" })).toBe("5.6.7.8");
    expect(ip({})).toBe("unknown");
  });
});
