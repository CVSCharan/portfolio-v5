import { test, expect } from '@playwright/test';

test.describe('Portfolio E2E Tests', () => {
  test('should navigate to the homepage and check title', async ({ page }) => {
    await page.goto('/');

    // Check if the page title matches
    await expect(page).toHaveTitle(/CVS Charan/i);

    // Check if the hero heading is present
    const heading = page.locator('h1', { hasText: 'I build things' });
    await expect(heading).toBeVisible();
  });

  test('should navigate to projects page from homepage', async ({ page }) => {
    await page.goto('/');

    // Click the "View Projects" button
    await page.click('text=View Projects');

    // Wait for URL to change to /projects
    await expect(page).toHaveURL(/.*\/projects/);

    // Ensure the projects page rendered its filter bar
    await expect(page.getByRole('button', { name: 'All Projects' })).toBeVisible();
  });
});

test("each article contents button controls its own navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/test-post");
  const controls = page.locator('button[aria-controls][aria-label="On this page"]');
  await expect(controls).toHaveCount(2);
  const targets = await controls.evaluateAll(buttons => buttons.map(button => {
    const id = button.getAttribute("aria-controls");
    return Array.from(document.querySelectorAll("nav[id]")).filter(nav => nav.id === id).length;
  }));
  expect(targets).toEqual([1, 1]);
  const toggle = page.getByRole("button", { name: "On this page" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
