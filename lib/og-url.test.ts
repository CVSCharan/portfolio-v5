import { describe, it, expect, vi, afterEach } from "vitest";
import { projectOgUrl, projectCoverUrl } from "@/lib/og-url";

describe("projectOgUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("encodes title, description, ratio and caps tags at 5", () => {
    const url = projectOgUrl(
      {
        title: "AI RAG Chatbot",
        description: "Talks to my resume",
        techStack: ["Next.js", "Prisma", "pgvector", "LangChain", "Gemini", "Vercel"],
      },
      "cinema"
    );

    expect(url).toContain("/api/og/project/v1?");
    expect(url).toContain("title=AI+RAG+Chatbot");
    expect(url).toContain("desc=Talks+to+my+resume");
    expect(url).toContain("ratio=cinema");
    // 6 tags in, 5 out
    expect(url.match(/tag=/g)).toHaveLength(5);
    expect(url).not.toContain("tag=Vercel");
  });

  it("omits optional params when absent", () => {
    const url = projectOgUrl({ title: "Plain" });
    expect(url).not.toContain("desc=");
    expect(url).not.toContain("ratio=");
    expect(url).not.toContain("tag=");
  });

  it("uses NEXT_PUBLIC_SITE_URL as base", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://charan-cvs.dev");
    const url = projectOgUrl({ title: "X" });
    expect(url.startsWith("https://charan-cvs.dev/api/og/project/v1?")).toBe(true);
  });
});

describe("projectCoverUrl", () => {
  it("prefers imageUrl", () => {
    expect(
      projectCoverUrl({ title: "T", imageUrl: "/cover.png", cachedScreenshotUrl: "https://s", demoUrl: "https://d" })
    ).toBe("/cover.png");
  });

  it("falls back to cached screenshot, then the OG card", () => {
    expect(projectCoverUrl({ title: "T", cachedScreenshotUrl: "https://shot" })).toBe("https://shot");
    expect(projectCoverUrl({ title: "T" })).toContain("/api/og/project/v1?title=T");
  });
});
