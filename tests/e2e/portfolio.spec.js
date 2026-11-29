import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Prueba reproducible: simula caída de la CDN y verifica degradación elegante.
  await page.route('https://cdn.jsdelivr.net/**', (route) => route.abort());
});

test('navegación, contenido y respaldo cuando Three.js no carga', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Código con');
  await expect(page.locator('#status')).toHaveText('Modo estático');
  await expect(page.locator('.scene-fallback')).toBeVisible();
  await page.getByRole('link', { name: 'Conoce mi enfoque' }).click();
  await expect(page).toHaveURL(/#identidad$/);
  await expect(page.locator('#stack')).toContainText('Three.js');
  expect(errors).toEqual([]);
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  expect(fits).toBe(true);
});

test('la terminal conserva el código con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#mindset-code').scrollIntoViewIfNeeded();
  await expect(page.locator('#mindset-code')).toContainText('AdaptarEstrategia()');
  await expect(page.locator('.typing-cursor')).toHaveCount(0);
});

test('la terminal puede repetir la escritura progresiva', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('#replay-code').scrollIntoViewIfNeeded();
  await page.locator('#replay-code').click();
  await expect(page.locator('.typing-cursor')).toBeVisible();
  await expect(page.locator('#mindset-code')).toContainText('AdaptarEstrategia()', { timeout: 20000 });
});
