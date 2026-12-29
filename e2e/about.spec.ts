import { test, expect } from '@playwright/test';

test('deve navegar da Home para a página A Publisher (/about) e voltar', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /a publisher/i }).click();
  await expect(page).toHaveURL('http://localhost:3000/about');
  await expect(
    page.getByRole('heading', { name: /forjados no metal, movidos por estratégia/i })
  ).toBeVisible();

  await page.getByRole('link', { name: /explorar jogos/i }).click();
  await expect(page).toHaveURL('http://localhost:3000/');
});
