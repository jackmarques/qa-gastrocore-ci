import { expect, type Page } from '@playwright/test';

/**
 * Entra pelo seletor de perfis de teste que o próprio Lab exibe na tela inicial.
 * Assim nenhuma senha ou PIN precisa existir no repositório.
 */
export async function entrarComPerfil(page: Page, nome: string) {
  await page.goto('/');
  await page.getByRole('main').getByRole('button', { name: nome }).click();
}

export async function entrarComoNutricionista(page: Page) {
  await entrarComPerfil(page, 'Dra. Beatriz Moura');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Cardápio');
}

export async function esperarTelaDeLogin(page: Page) {
  await expect(page.getByRole('button', { name: 'Entrar no Sistema' })).toBeVisible();
}
