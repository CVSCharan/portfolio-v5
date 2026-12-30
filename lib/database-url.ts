import { targetsProduction } from "./production-compute";

const localDatabases = new Set(["/portfolio_dev", "/portfolio_test"]);

export function portfolioDatabaseUrl(usage: "app" | "maintenance" = "app") {
  const raw = process.env.DATABASE_URL;
  const blocked = new Error(
    "Portfolio database blocked. Configure an isolated portfolio database."
  );
  if (!raw) throw blocked;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw blocked;
  }
  if (!["postgres:", "postgresql:"].includes(url.protocol) || url.hash || raw !== raw.trim() || /[\\\r\n\t]/.test(raw)) throw blocked;
  // libpq-compatible connection options can override the apparent URL target.
  for (const key of url.searchParams.keys()) {
    if (!["sslmode", "channel_binding", "application_name", "connect_timeout"].includes(key)) throw blocked;
  }

  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  const allowedLocal = process.env.CI ? url.pathname === "/portfolio_test" : localDatabases.has(url.pathname);
  if (local && allowedLocal && url.username === "portfolio_local" && !process.env.VERCEL_ENV) {
    return raw;
  }

  if (usage === "app" && url.pathname === "/neondb" && url.username === "neondb_owner" &&
      (!url.port || url.port === "5432") && url.searchParams.getAll("sslmode").length === 1 &&
      ["require", "verify-full"].includes(url.searchParams.get("sslmode") ?? "")) {
    if (process.env.VERCEL_ENV === "production" && url.hostname.includes("-pooler.") && targetsProduction(url.hostname)) return raw;
    const preview = process.env.PORTFOLIO_PREVIEW_HOST;
    if (process.env.VERCEL_ENV === "preview" && preview?.endsWith(".neon.tech") && preview.includes("-pooler.") &&
        url.hostname === preview && !targetsProduction(preview)) return raw;
  }
  throw blocked;
}
