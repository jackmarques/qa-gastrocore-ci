import { test, expect } from '@playwright/test';
import { entrarComPerfil, esperarTelaDeLogin } from './helpers';

test('KDS: cozinheiro acessa o terminal da cozinha sem ver valores em R$', async ({ page }) => {
  await entrarComPerfil(page, 'Chef Antônio Silva');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('TEXTO ERRADO');
  const estacoes = page.getByRole('navigation', { name: 'Estações do KDS' });
  await expect(estacoes.getByRole('button', { name: 'Fila KDS' })).toBeVisible();
  await expect(page.getByRole('main').getByRole('button', { name: 'Todas Praças' })).toBeVisible();

  // Regra de negócio: o chão de fábrica é "Zero R$".
  await expect(page.locator('body')).not.toContainText('R$');

  await page.getByRole('button', { name: 'Sair', exact: true }).click();
  await esperarTelaDeLogin(page);
});
