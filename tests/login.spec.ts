import { test, expect } from '@playwright/test';
import { entrarComoNutricionista, esperarTelaDeLogin } from './helpers';

test.describe('Acesso ao sistema', () => {
  test('não envia o login com os campos vazios', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Entrar no Sistema' }).click();

    const email = page.getByPlaceholder('nome@empresa.com.br');
    const campoObrigatorioVazio = await email.evaluate(
      (campo) => (campo as HTMLInputElement).validity.valueMissing,
    );
    expect(campoObrigatorioVazio).toBe(true);
    await esperarTelaDeLogin(page);
  });

  test('nutricionista entra no backoffice e sai da conta', async ({ page }) => {
    await entrarComoNutricionista(page);

    const menuLateral = page.getByRole('complementary');
    await expect(menuLateral.getByRole('button', { name: 'Fichas Técnicas' })).toBeVisible();

    await menuLateral.getByTitle('Preferências da conta, tema e sair').click();
    await menuLateral.getByRole('button', { name: 'Sair da Conta' }).click();
    await esperarTelaDeLogin(page);
  });
});
