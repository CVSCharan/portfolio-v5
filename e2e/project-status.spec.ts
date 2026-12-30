import { test, expect } from "@playwright/test";

test("missing projects return an HTTP 404 before any loading UI streams", async ({ request }) => {
  const path = "/projects/missing-" + crypto.randomUUID();
  for (const agent of ["Mozilla/5.0", "Googlebot"]) {
    const response = await request.get(path, {
      headers: { Accept: "text/html", "User-Agent": agent },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(404);
    expect(await response.text()).toMatch(/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i);
  }
});

test("a hidden project and a draft article stay out of the public site", async ({ request }) => {
  for (const path of ["/projects/hidden-test", "/blog/hidden-test"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
  }
});
