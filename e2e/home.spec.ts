import { test, expect } from '@playwright/test';

test('deve carregar a página inicial da Tetsuverse', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('http://localhost:3000/');
});

