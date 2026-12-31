import { productionOrigin } from "../lib/site-url";
import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const AXE_SOURCE = readFileSync(
  path.resolve(process.cwd(), 'node_modules/axe-core/axe.min.js'),
  'utf8'
);

async function runAxe(page: Page) {
  await page.addScriptTag({ content: AXE_SOURCE });
  return page.evaluate(async () => {
    const results = await (window as any).axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return results.violations.map((v: any) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
    }));
  });
}

function collectPageIssues(page: Page) {
  const consoleErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  return consoleErrors;
}

async function horizontalOverflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
}

test.describe('Public pages', () => {
  test('homepage has title, hero heading and no horizontal overflow', async ({ page }) => {
    const errors = collectPageIssues(page);
    await page.goto('/');
    await expect(page).toHaveTitle(/CVS Charan/i);
    await expect(page.locator('h1', { hasText: 'I build web apps with AI and data.' })).toBeVisible();
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('navigation reaches projects from the hero CTA', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'View projects' }).click();
    await expect(page).toHaveURL(/\/projects/);
    const filters = page.getByRole('navigation', { name: 'Filter projects by technology' });
    await expect(filters.getByRole('link', { name: 'All projects' })).toBeVisible();
    const technology = filters.getByRole('link').nth(1);
    await technology.click();
    await expect(page).toHaveURL(/\?tech=/);
    await expect(filters.locator('[aria-current="true"]')).toHaveCount(1);
    await filters.getByRole('link', { name: 'All projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);
  });

  for (const route of ['/about', '/experience', '/skills', '/credentials', '/lab', '/blog', '/resume', '/contact']) {
    test(`${route} renders with no console errors or overflow`, async ({ page }) => {
      const errors = collectPageIssues(page);
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      expect(await horizontalOverflow(page)).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }

  test('resume page offers a print/download action', async ({ page }) => {
    await page.goto('/resume');
    await expect(page.getByRole('button', { name: /Download PDF/i })).toBeVisible();
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.resume-sheet')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'CVS Charan' })).toBeVisible();
  });

  test('sitemap and robots are served', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const body = await sitemap.text();
    const origin = productionOrigin;
    const paths = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    expect(paths.length).toBeGreaterThanOrEqual(10);
    expect(paths.every(url => new URL(url).origin === origin)).toBe(true);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).not.toContain(origin + "/projects/hidden-test");
    expect(paths).not.toContain(origin + "/blog/hidden-test");
    expect(body).toContain('/lab');
    expect(body).toContain('/credentials');

    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    const robotsBody = await robots.text();
    expect(robotsBody).toContain('Sitemap: ' + origin + '/sitemap.xml');
    expect(robotsBody).toContain('Disallow: /admin/');
  });
});

test.describe('Admin protection', () => {
  for (const route of ['/admin', '/admin/projects', '/admin/settings', '/admin/blogs']) {
    test(`${route} redirects unauthenticated visitors to login`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login/);
    });
  }

  test('login page is reachable and rejects invalid credentials generically', async ({ page }) => {
    await page.goto('/admin/login');
    await expect(page.getByRole('heading', { name: /Access/ })).toBeVisible();

    await page.fill('#username', 'not-an-admin');
    await page.fill('#password', 'wrong-password');
    await page.click('button[type="submit"]');
    await expect(page.getByRole('alert').filter({ hasText: /Invalid username or password/i })).toBeVisible();
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('login page is noindex', async ({ page }) => {
    await page.goto('/admin/login');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });
});

test.describe('Contact form', () => {
  test('validates and reports errors without crashing', async ({ page }) => {
    await page.goto('/contact');
    await page.fill('#name', 'E2E Tester');
    await page.fill('#email', 'e2e@example.com');
    await page.fill('#message', 'short');
    await page.click('button[type="submit"]');
    await expect(page.getByRole('alert').filter({ hasText: /at least 10 characters/i })).toBeVisible();
  });

  test('submits a valid message and shows confirmation', async ({ page }) => {
    await page.goto('/contact');
    await page.fill('#name', 'E2E Tester');
    await page.fill('#email', 'e2e@example.com');
    await page.fill('#subject', 'E2E subject');
    await page.fill('#message', 'This is an automated end-to-end test message.');
    await page.click('button[type="submit"]');
    await expect(page.getByRole('status')).toContainText(/sent/i);
  });
});

test.describe('Interactive features', () => {
  test('AI assistant opens and closes with keyboard', async ({ page }) => {
    await page.goto('/');
    const launcher = page.getByRole('button', { name: 'Open AI assistant' });
    await expect(launcher).toBeVisible();
    const example = page.getByText('See how it works', { exact: true });
    await example.click();
    await expect(page.getByText('Gemini embeds the question.', { exact: false })).toBeVisible();
    await launcher.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: /Ask about Charan/ });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(launcher).toBeFocused();
  });

  test('hacker terminal opens on the secret code, traps focus and closes on Escape', async ({ page }) => {
    await page.goto('/lab');
    await page.getByRole('heading', { name: 'Lab', exact: true }).waitFor();
    await page.locator('body').click({ position: { x: 5, y: 5 } });
    await page.keyboard.type('hacker');
    const dialog = page.getByRole('dialog', { name: 'Hacker terminal' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('mobile menu exposes navigation and restores focus on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const summary = page.locator('summary').filter({ hasText: /^Menu$/ });
    await summary.click();
    await expect(page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Contact' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden();
    await expect(summary).toBeFocused();
  });

  test('no horizontal overflow on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/', '/projects', '/about', '/resume']) {
      await page.goto(route);
      expect(await horizontalOverflow(page), `${route} at 390px`).toBeLessThanOrEqual(1);
    }
  });
});

test.describe('Accessibility (axe-core, WCAG 2.2 AA tags)', () => {
  const pages = ['/', '/about', '/projects', '/experience', '/skills', '/credentials', '/blog', '/contact', '/resume', '/lab', '/admin/login'];
  for (const route of pages) {
    test(`axe scan: ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const violations = await runAxe(page);
      // Report but only fail on serious/critical to keep the baseline actionable.
      const blocking = violations.filter((v: { impact: string | null }) => v.impact === 'serious' || v.impact === 'critical');
      if (blocking.length > 0) {
        console.log(`axe ${route}:`, JSON.stringify(violations, null, 2));
      }
      expect(blocking).toEqual([]);
    });
  }
});
