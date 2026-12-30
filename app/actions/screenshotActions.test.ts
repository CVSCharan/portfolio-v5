import { beforeEach, describe, expect, it, vi } from "vitest";
import contract from "@/src/prisma/contract.json";
import { regenerateProjectScreenshot } from "./screenshotActions";

const mocks = vi.hoisted(() => ({
  session: vi.fn(),
  capture: vi.fn(),
  update: vi.fn(),
  first: vi.fn(),
  revalidate: vi.fn(),
}));

vi.mock("next-auth", () => ({ default: vi.fn(), getServerSession: mocks.session }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
vi.mock("@/lib/microlink", () => ({ fetchMicrolinkScreenshot: mocks.capture }));
vi.mock("@/src/prisma/db", () => ({
  db: { orm: { public: { Project: {
    where: () => ({ first: mocks.first, update: mocks.update }),
  } } } },
}));

describe("project screenshot cache", () => {
  beforeEach(() => vi.resetAllMocks());

  it("uses the runtime contract's URL and timestamp codecs", () => {
    const fields = contract.domain.namespaces.public.models.Project.fields;
    expect(fields.cachedScreenshotUrl.type.codecId).toBe("pg/text@1");
    expect(fields.screenshotUpdatedAt.type.codecId).toBe("pg/timestamptz-string@1");
  });

  it("stores the generated URL and an ISO timestamp together", async () => {
    const url = "https://example.com/cover.png";
    mocks.session.mockResolvedValue({ user: { id: "1" } });
    mocks.first.mockResolvedValue({ slug: "demo", demoUrl: "https://example.com" });
    mocks.capture.mockResolvedValue(url);

    await regenerateProjectScreenshot(1);

    expect(mocks.update).toHaveBeenCalledExactlyOnceWith({
      cachedScreenshotUrl: url,
      screenshotUpdatedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/),
    });
    expect(mocks.revalidate).toHaveBeenCalledWith("/projects/demo");
  });

  it("leaves cached data alone when the capture fails", async () => {
    mocks.session.mockResolvedValue({ user: { id: "1" } });
    mocks.first.mockResolvedValue({ slug: "demo", demoUrl: "https://example.com" });
    mocks.capture.mockResolvedValue(null);
    await regenerateProjectScreenshot(1);
    expect(mocks.update).not.toHaveBeenCalled();
    expect(mocks.revalidate).not.toHaveBeenCalled();
  });
});
