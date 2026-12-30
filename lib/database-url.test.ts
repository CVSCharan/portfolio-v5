import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { portfolioDatabaseUrl } from "./database-url";

const productionHost = "ep-approved-pooler.test.neon.tech";
vi.mock("./production-compute", () => ({
  targetsProduction: (host: string) => ["ep-approved-pooler.test.neon.tech", "ep-approved.test.neon.tech"].includes(host),
}));

const local = "postgresql://portfolio_local@127.0.0.1:5433/portfolio_test";
const production = `postgresql://neondb_owner@${productionHost}/neondb?sslmode=require`;

describe("portfolio database isolation", () => {
  beforeEach(() => {
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("PORTFOLIO_PREVIEW_HOST", undefined);
  });
  afterEach(() => vi.unstubAllEnvs());

  it.each(["", "invalid", "mysql://portfolio_local@localhost/portfolio_dev",
    "postgres://portfolio_local@localhost/trading", "postgres://other@localhost/portfolio_dev",
    local + "?host=elsewhere", local + "?dbname=other", local + "?options=another",
    "postgres://portfolio_local@another.neon.tech/portfolio_dev", production,
  ])("rejects unapproved local target %# without disclosing its value", (url) => {
    vi.stubEnv("DATABASE_URL", url);
    expect(() => portfolioDatabaseUrl()).toThrow(/^Portfolio database blocked/);
    expect(() => portfolioDatabaseUrl("maintenance")).toThrow(/^Portfolio database blocked/);
  });

  it("allows local test and development databases with the portfolio role", () => {
    vi.stubEnv("DATABASE_URL", local);
    expect(portfolioDatabaseUrl("maintenance")).toBe(local);
    vi.stubEnv("DATABASE_URL", "postgres://portfolio_local@localhost/portfolio_dev");
    expect(portfolioDatabaseUrl()).toContain("/portfolio_dev");
  });

  it("refuses the developer database during CI", () => {
    vi.stubEnv("CI", "true");
    vi.stubEnv("DATABASE_URL", local.replace("portfolio_test", "portfolio_dev"));
    expect(() => portfolioDatabaseUrl("maintenance")).toThrow();
  });

  it("requires the pinned production compute and TLS for app traffic only", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("DATABASE_URL", production);
    expect(portfolioDatabaseUrl()).toBe(production);
    expect(() => portfolioDatabaseUrl("maintenance")).toThrow();
    for (const url of [production.replace("require","disable"), production.replace("ep-","ep-other-"), local]) {
      vi.stubEnv("DATABASE_URL", url);
      expect(() => portfolioDatabaseUrl()).toThrow();
    }
  });

  it("requires a distinct preview hostname and refuses production in preview", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("DATABASE_URL", production);
    vi.stubEnv("PORTFOLIO_PREVIEW_HOST", new URL(production).hostname);
    expect(() => portfolioDatabaseUrl()).toThrow();
    const preview = production.replace(/ep-[^.]+/, "ep-preview-pooler");
    vi.stubEnv("DATABASE_URL", preview);
    expect(() => portfolioDatabaseUrl()).toThrow();
    vi.stubEnv("PORTFOLIO_PREVIEW_HOST", new URL(preview).hostname);
    expect(portfolioDatabaseUrl()).toBe(preview);
    expect(() => portfolioDatabaseUrl("maintenance")).toThrow();
  });
});
