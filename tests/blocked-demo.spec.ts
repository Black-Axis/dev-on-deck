// Deliberately failing test for #4: shows that a failing test blocks merging. Never merge.
import { expect, test } from '@playwright/test';

test('deliberately fails', async ({ page }) => {
  await page.goto('/components/button/');
  await expect(page.getByRole('heading', { name: 'This heading does not exist' })).toBeVisible({ timeout: 2000 });
});
