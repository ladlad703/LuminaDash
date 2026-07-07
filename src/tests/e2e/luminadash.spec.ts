import { expect, test } from '@playwright/test';

test('loads LuminaDash screen and renders charts', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('流光大屏')).toBeVisible();
  await expect(page.getByText('LuminaDash')).toBeVisible();
  await expect(page.locator('canvas').first()).toBeVisible({ timeout: 15_000 });
});
