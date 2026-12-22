import { test, expect } from '@playwright/test';
import { entrarComoNutricionista } from './helpers';

test('cardápio: avança uma semana e volta para a atual', async ({ page }) => {
  await entrarComoNutricionista(page);

  // Ex.: "21/12 — 27/12"
  const periodo = page.getByRole('main').getByText(/^\d{2}\/\d{2} — \d{2}\/\d{2}$/);
  const semanaAtual = await periodo.innerText();

  await page.getByRole('button', { name: 'Próxima semana' }).click();
  await expect(periodo).not.toHaveText(semanaAtual);

  await page.getByRole('button', { name: 'Semana anterior' }).click();
  await expect(periodo).toHaveText(semanaAtual);
});
