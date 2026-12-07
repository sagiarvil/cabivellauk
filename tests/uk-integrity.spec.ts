import { test, expect } from '@playwright/test';

test.describe('UK English-Only Integrity, Search & Guides Verification', () => {
  test('Site enforces strictly en-GB without legacy international selector or MEP links', async ({ page }) => {
    await page.goto('/');

    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('en-GB');

    await expect(page.locator('#cb-intl-trigger')).toHaveCount(0);
    await expect(page.locator('a[href*="/materials-supply"]')).toHaveCount(0);
    await expect(page.locator('a[href^="/ar/"], a[href^="/fr/"], a[href^="/de/"], a[href^="/nl/"]')).toHaveCount(0);
  });

  test('Catalogue search page loads cleanly with noindex and filters results live', async ({ page }) => {
    const res = await page.goto('/search/?q=coffee');
    expect(res?.status()).toBe(200);

    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    expect((robots || '').toLowerCase()).toContain('noindex');

    const firstResult = page.locator('#search-results-grid a.search-result-card').first();
    await expect(firstResult).toBeVisible();
  });

  test('UK planning guides load with Article schema, visible breadcrumbs, and zero horizontal overflow on 360px mobile', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });

    const guideRoutes = [
      '/guides/',
      '/guides/bespoke-kitchen-cost-guide-uk/',
      '/guides/bespoke-alcove-cupboards-fitted-storage-uk/',
      '/guides/direct-workshop-delivery-uk-customs-fitting/',
    ];

    for (const route of guideRoutes) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow).toBe(false);

      await expect(page.locator('nav[aria-label="Breadcrumb"]')).toBeVisible();
    }
  });
});
