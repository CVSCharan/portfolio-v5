import { describe, it, expect } from "vitest";
import { clientKey, rateLimit } from "@/lib/rate-limit";

describe("clientKey", () => {
  it("is deterministic and opaque", () => {
    const a = clientKey("1.2.3.4", "Mozilla/5.0");
    const b = clientKey("1.2.3.4", "Mozilla/5.0");
    expect(a).toBe(b);
    expect(a).not.toContain("1.2.3.4");
    expect(a).toHaveLength(32);
  });

  it("differs by ip or user agent", () => {
    expect(clientKey("1.2.3.4", "UA")).not.toBe(clientKey("5.6.7.8", "UA"));
    expect(clientKey("1.2.3.4", "UA")).not.toBe(clientKey("1.2.3.4", "Other"));
  });
});

describe("rateLimit (memory fallback)", () => {
  it("allows up to the limit, then blocks within the window", async () => {
    const key = `test-${Date.now()}-${Math.random()}`;
    const first = await rateLimit(key, 2, 60_000);
    const second = await rateLimit(key, 2, 60_000);
    const third = await rateLimit(key, 2, 60_000);

    expect(first.ok).toBe(true);
    expect(second.ok).toBe(true);
    expect(third.ok).toBe(false);
    expect(third.remaining).toBe(0);
  });

  it("tracks windows independently per key", async () => {
    const a = `a-${Math.random()}`;
    const b = `b-${Math.random()}`;
    await rateLimit(a, 1, 60_000);
    expect((await rateLimit(a, 1, 60_000)).ok).toBe(false);
    expect((await rateLimit(b, 1, 60_000)).ok).toBe(true);
  });
});
