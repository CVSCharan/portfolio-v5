// The production compute must be reviewed again if Neon replaces the endpoint.
export const productionHost = "ep-mute-sea-biooeo6z-pooler.c-5.ap-southeast-1.aws.neon.tech";
const localDatabases = new Set(["/portfolio_dev", "/portfolio_test"]);

export function portfolioDatabaseUrl(usage: "app" | "maintenance" = "app") {
  const raw = process.env.DATABASE_URL;
  const blocked = new Error(
    "Portfolio database blocked. Configure an isolated portfolio target (see docs/audits/database-isolation.md)."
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
  if (local && localDatabases.has(url.pathname) && url.username === "portfolio_local" && !process.env.VERCEL_ENV) {
    return raw;
  }

  if (usage === "app" && url.pathname === "/neondb" && url.username === "neondb_owner" &&
      (!url.port || url.port === "5432") && url.searchParams.getAll("sslmode").length === 1 &&
      ["require", "verify-full"].includes(url.searchParams.get("sslmode") ?? "")) {
    if (process.env.VERCEL_ENV === "production" && url.hostname === productionHost) return raw;
    const preview = process.env.PORTFOLIO_PREVIEW_HOST;
    if (process.env.VERCEL_ENV === "preview" && preview?.endsWith(".neon.tech") && preview.includes("-pooler.") &&
        url.hostname === preview && preview !== productionHost &&
        preview !== productionHost.replace("-pooler.", ".")) return raw;
  }
  throw blocked;
}
