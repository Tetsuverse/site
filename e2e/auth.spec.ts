import { test, expect } from '@playwright/test';

test('deve acessar o portal Tetsu ID pelo botão da Navbar e alternar para cadastro', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /tetsu id/i }).click();
  await expect(page).toHaveURL('http://localhost:3000/login');

  await page.getByRole('tab', { name: /forjar tetsu id/i }).click();
  await expect(page.getByLabel(/codinome/i)).toBeVisible();
});
