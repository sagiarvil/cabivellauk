import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility & Motion Tests', () => {
  test('Skip to content link is present and targets #main', async ({ page }) => {
    await page.goto('/');
    const skipLink = page.locator('a.skip');
    await expect(skipLink).toBeAttached();
    expect(await skipLink.getAttribute('href')).toBe('#main');
    await expect(page.locator('main#main')).toBeAttached();
  });

  test('Page supports prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const reveal = page.locator('[data-reveal]').first();
    await expect(reveal).toBeAttached();
  });

  test('Key commercial routes pass Axe WCAG 2.1 AA serious/critical checks', async ({ page }) => {
    for (const route of ['/', '/coffee-corners/', '/enquire/', '/our-team/', '/international-delivery/', '/trade/europe/']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      // Trigger scroll-reveal sections so stationary resting contrast is evaluated rather than mid-fade opacity
      await page.evaluate(async () => {
        const step = Math.max(400, Math.floor(window.innerHeight * 0.8));
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const blocking = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
      expect(blocking, `Blocking a11y violations on ${route}: ${JSON.stringify(blocking.map((v) => v.id))}`).toEqual([]);
    }
  });
});
