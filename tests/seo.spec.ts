import { test, expect } from '@playwright/test';

test.describe('SEO & Structured Data Verification', () => {
  test('Homepage has Organization, WebSite, and zero fake entity IDs', async ({ page }) => {
    await page.goto('/');

    const jsonLdScripts = page.locator('script[type="application/ld+json"]');
    const count = await jsonLdScripts.count();
    expect(count).toBeGreaterThanOrEqual(1);

    let combined = '';
    for (let i = 0; i < count; i++) {
      combined += (await jsonLdScripts.nth(i).textContent()) || '';
    }
    expect(combined).toContain('Organization');
    expect(combined).toContain('WebSite');
    expect(combined).toContain('Cabivella');
    expect(combined).not.toContain('Q11589432');
    expect(combined).not.toContain('/g/11c5_cabivella');
  });

  test('Model page has ItemPage + Service schema and BreadcrumbList (never unpriced Product)', async ({ page }) => {
    await page.goto('/collections/kitchens/belgravia-handleless/');

    const jsonLdScripts = page.locator('script[type="application/ld+json"]');
    const count = await jsonLdScripts.count();

    let combined = '';
    for (let i = 0; i < count; i++) {
      combined += (await jsonLdScripts.nth(i).textContent()) || '';
    }

    expect(combined).toContain('"ItemPage"');
    expect(combined).toContain('"Service"');
    expect(combined).toContain('"BreadcrumbList"');
    expect(combined).not.toContain('"@type":"Product"');
    expect(combined).not.toContain('"@type": "Product"');
  });

  test('Priority UK hubs and guides render canonical, visible spec summary, and matching visible FAQPage JSON-LD', async ({ page }) => {
    const priorityRoutes = [
      '/collections/kitchens/wimbledon-village-in-frame-shaker/',
      '/collections/pantry-larder/',
      '/collections/fitted-storage/',
      '/coffee-corners/',
      '/guides/bespoke-kitchen-cost-guide-uk/',
      '/trade/',
    ];

    for (const route of priorityRoutes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://cabivella.co.uk${route}`);

      await expect(page.locator('#hero-answer-engine')).toBeVisible();
      await expect(page.locator('#cb-visible-faq')).toBeVisible();

      const jsonLdScripts = page.locator('script[type="application/ld+json"]');
      const count = await jsonLdScripts.count();
      let hasFaq = false;
      for (let i = 0; i < count; i++) {
        const text = await jsonLdScripts.nth(i).textContent();
        if (text && text.includes('FAQPage')) {
          hasFaq = true;
        }
      }
      expect(hasFaq).toBe(true);
    }
  });

  test('Migrated Astro routes (/our-team/, /international-delivery/, /trade/europe/) render Layout, canonical, and JSON-LD', async ({ page }) => {
    const migratedRoutes = [
      { path: '/our-team/', expectedType: 'AboutPage' },
      { path: '/international-delivery/', expectedType: 'WebPage' },
      { path: '/trade/europe/', expectedType: 'WebPage' },
    ];

    for (const item of migratedRoutes) {
      const response = await page.goto(item.path);
      expect(response?.status()).toBe(200);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://cabivella.co.uk${item.path}`);

      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('footer.site-footer')).toBeVisible();
      expect(await page.locator('h1').count()).toBe(1);

      const combined = (await page.locator('script[type="application/ld+json"]').allTextContents()).join('\n');
      expect(combined).toContain(item.expectedType);
      expect(combined).toContain('BreadcrumbList');
    }
  });

  test('Consent Mode v2 blocks GA cookies before consent and updates cleanly on accept/reject', async ({ page, context }) => {
    await page.goto('/');
    const cookiesBefore = await context.cookies();
    expect(cookiesBefore.some((c) => c.name.startsWith('_ga'))).toBe(false);

    const consentDefaults = await page.evaluate(() => {
      return (window as any).dataLayer?.filter((entry: any[]) => entry?.[0] === 'consent' && entry?.[1] === 'default')?.[0]?.[2];
    });
    expect(consentDefaults?.analytics_storage).toBe('denied');

    await page.click('#cookie-reject-btn');
    await expect(page.locator('#cookie-banner')).toBeHidden();
    const cookiesAfterReject = await context.cookies();
    expect(cookiesAfterReject.some((c) => c.name.startsWith('_ga'))).toBe(false);
    expect(await page.evaluate(() => localStorage.getItem('cabivella_cookie_consent'))).toBe('rejected');

    await page.click('#cabivella-cookie-prefs-btn');
    await expect(page.locator('#cookie-banner')).toBeVisible();
    await page.click('#cookie-accept-btn');
    expect(await page.evaluate(() => localStorage.getItem('cabivella_cookie_consent'))).toBe('accepted');
  });

  test('whatsapp_click event strips PII and fires safely when consent is accepted', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('cabivella_cookie_consent', 'accepted');
    });
    await page.reload();

    const result = await page.evaluate(() => {
      return (window as any).cabivellaTrack?.('whatsapp_click', {
        lead_surface: 'header_whatsapp',
        name: 'PII Must Be Dropped',
        email: 'user@example.com',
        message: 'Secret notes'
      });
    });
    expect(result).toBe(true);

    const trackedPayload = await page.evaluate(() => {
      const events = (window as any).dataLayer?.filter((entry: any[]) => entry?.[0] === 'event' && entry?.[1] === 'whatsapp_click') || [];
      return events.length ? events[events.length - 1][2] : null;
    });
    expect(trackedPayload?.lead_surface).toBe('header_whatsapp');
    expect(trackedPayload?.name).toBeUndefined();
    expect(trackedPayload?.email).toBeUndefined();
    expect(trackedPayload?.message).toBeUndefined();
  });
});
