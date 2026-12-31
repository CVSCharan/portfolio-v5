import { afterEach, describe, expect, it, vi } from "vitest";
import { productionOrigin, siteOrigin } from "./site-url";
import { projectOgUrl } from "@/lib/og-url";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

const all = vi.fn();
const query = { where: vi.fn(), select: vi.fn(), all };
query.where.mockReturnValue(query);
query.select.mockReturnValue(query);

vi.mock("@/src/prisma/db", () => ({
  get db() {
    return { orm: { public: { Project: query, BlogPost: query } } };
  },
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("public URL policy", () => {
  it.each([undefined, "", "http://localhost:3000", "https://preview.example", "bad input"])(
    "keeps production canonical with setting %s", (value) => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("NEXT_PUBLIC_SITE_URL", value);
      expect(new URL(projectOgUrl({ title: "Fixture" })).origin).toBe(productionOrigin);
      expect(siteOrigin()).toBe("https://www.charan-cvs.dev");
      expect(robots().sitemap).toBe(productionOrigin + "/sitemap.xml");
    }
  );

  it("normalizes a development origin and rejects embedded credentials and paths", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000/");
    expect(siteOrigin()).toBe("http://localhost:3000");
    for (const bad of ["https://user@example.com", "https://example.com/page", "javascript:alert(1)"]) {
      vi.stubEnv("NEXT_PUBLIC_SITE_URL", bad);
      expect(() => siteOrigin()).toThrow();
    }
  });

  it("maps active projects and published posts to the canonical host", async () => {
    vi.stubEnv("NODE_ENV", "production");
    all.mockResolvedValueOnce([{ slug: "one project" }]).mockResolvedValueOnce([{ slug: "post" }]);
    const urls = (await sitemap()).map((entry) => entry.url);
    expect(query.where.mock.calls).toEqual([[{ isActive: true }], [{ published: true }]]);
    expect(urls.every((href) => new URL(href).origin === productionOrigin)).toBe(true);
    for (const path of ["/lab", "/credentials", "/projects/one%20project", "/blog/post"]) {
      expect(urls).toContain(productionOrigin + path);
    }
    expect(new Set(urls).size).toBe(urls.length);
  });
});
