import { test, expect } from '@playwright/test';

test.describe('Enquiry Form Tests', () => {
  test('Enquiry form contains required fields and inputs', async ({ page }) => {
    await page.goto('/enquire/');

    await expect(page.locator('#enquiry-name')).toBeVisible();
    await expect(page.locator('#enquiry-email')).toBeVisible();
    await expect(page.locator('#enquiry-phone')).toBeVisible();
    await expect(page.locator('#enquiry-message')).toBeVisible();
    await expect(page.locator('#submit-btn')).toBeVisible();

    // Verify WhatsApp fallback link is present
    await expect(page.locator('a.whatsapp-direct-link')).toBeVisible();
  });

  test('Enquiry form rejects empty submission, preserves idempotency key, and fires deduplicated generate_lead only on backend acceptance', async ({ page }) => {
    await page.goto('/enquire/');

    // Empty submit must fail validation without hitting backend or triggering generate_lead
    let apiCalls = 0;
    await page.route('**/api/enquiries', async (route) => {
      apiCalls += 1;
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ status: 'success', leadId: 'lead_test_verified_001', deduplicated: false })
      });
    });

    await page.click('#submit-btn');
    await expect(page.locator('#form-feedback')).toBeVisible();
    await expect(page.locator('#form-feedback')).toHaveClass(/is-error/);
    expect(apiCalls).toBe(0);

    // Accept consent so generate_lead dataLayer pushes can be observed
    await page.evaluate(() => {
      (window as any).cabivellaUpdateConsent?.(true);
    });

    const initialIdem = await page.locator('#enquiry-idempotency').inputValue();
    expect(initialIdem.length).toBeGreaterThan(8);

    await page.fill('#enquiry-name', 'Eleanor Vance');
    await page.fill('#enquiry-email', 'eleanor@example.co.uk');
    await page.fill('#enquiry-phone', '+44 7700 900077');
    await page.fill('#enquiry-postcode', 'SW1W 9TQ');
    await page.fill('#enquiry-message', 'In-frame shaker kitchen run 420cm with island.');

    await page.click('#submit-btn');
    await expect(page.locator('#form-feedback')).toHaveClass(/is-success/);
    await expect(page.locator('#form-feedback')).toContainText('lead_test_verified_001');
    expect(apiCalls).toBe(1);

    // Re-submitting without editing preserves the same idempotencyKey and deduplicates generate_lead
    await page.click('#submit-btn');
    expect(apiCalls).toBe(2);
    expect(await page.locator('#enquiry-idempotency').inputValue()).toBe(initialIdem);

    const leadEvents = await page.evaluate(() => {
      return (window as any).dataLayer?.filter((entry: any[]) => entry?.[0] === 'event' && entry?.[1] === 'generate_lead') || [];
    });
    expect(leadEvents.length).toBe(1);
    expect(leadEvents[0][2]?.name).toBeUndefined();
    expect(leadEvents[0][2]?.email).toBeUndefined();
  });
});
