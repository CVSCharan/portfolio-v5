import { test, expect } from "@playwright/test";
import { productionOrigin } from "../lib/site-url";

test("sitemap links resolve with matching canonical and Open Graph URLs", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const links = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  expect(new Set(links).size).toBe(links.length);
  expect(links).toHaveLength(16);
  expect(links).toContain(productionOrigin + "/lab");
  expect(links).toContain(productionOrigin + "/credentials");
  expect(links.some(link => link.includes("hidden-test"))).toBe(false);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: " + productionOrigin + "/sitemap.xml");
  expect(robots).not.toContain("localhost");
  for (const url of links) {
    const { origin, pathname } = new URL(url);
    expect(origin).toBe(productionOrigin);
    // Always visit the test server, even when the SEO URL names production.
    const response = await page.goto(pathname, { waitUntil: "domcontentloaded" });
    expect(response?.status(), pathname).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveJSProperty("href", url);
    const og = page.locator('meta[property="og:url"]');
    await expect(og).toHaveAttribute("content", /.+/);
    expect(new URL((await og.getAttribute("content"))!).href).toBe(url);
  }
});

test("anonymous API clients receive safe errors", async ({ request }) => {
  const session = await request.get("/api/auth/session");
  expect(await session.json()).not.toHaveProperty("user");
  const invalid = await request.post("/api/chat", { data: { question: "" } });
  expect(invalid.status()).toBe(400);
  const crossOrigin = await request.post("/api/analytics/pageview", {
    headers: { origin: "https://invalid.example", "user-agent": "portfolio-audit" },
    data: { path: "/" },
  });
  expect(crossOrigin.status()).toBe(403);
});
