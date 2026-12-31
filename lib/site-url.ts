export const productionOrigin = "https://www.charan-cvs.dev";

// Allow a local origin only outside a production build. Never infer canonical
// hosts from request headers or a preview alias.
export function siteOrigin() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (process.env.NODE_ENV === "production") return productionOrigin;
  if (!value) return "http://localhost:3000";

  try {
    const url = new URL(value);
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      throw new Error();
    }
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol === "https:" || (local && url.protocol === "http:")) return url.origin;
  } catch {
    // Invalid configuration has one predictable error, without logging its value.
  }
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin or local development URL");
}
