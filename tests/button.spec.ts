import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Button Gallery page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/button/');
  });

  test('shows the Button preview with its accessible name', async ({ page }) => {
    const preview = page.getByTestId('preview');
    await expect(preview.getByRole('button', { name: 'Save changes' })).toBeVisible();
  });

  test('the Button can be reached with the Tab key', async ({ page }) => {
    const button = page.getByTestId('preview').getByRole('button', { name: 'Save changes' });
    for (let i = 0; i < 10 && !(await button.evaluate((el) => el === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(button).toBeFocused();
  });

  test('has no axe violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
