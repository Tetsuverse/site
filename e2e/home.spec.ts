import { test, expect } from '@playwright/test';

test.describe('Home Showcase Tetsuverse', () => {
  test('deve exibir o carrossel hero e navegar pelas abas de jogos fluidamente', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /project iron: tcg/i }).first()).toBeVisible();

    const devTab = page.getByRole('tab', { name: /em desenvolvimento/i });
    await devTab.click();
    await expect(devTab).toHaveAttribute('aria-selected', 'true');

    const officialLink = page.getByRole('link', { name: /visitar site oficial/i });
    await expect(officialLink).toHaveAttribute('target', '_blank');
  });
});
