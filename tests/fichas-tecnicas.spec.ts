import { test, expect } from '@playwright/test';
import { entrarComoNutricionista } from './helpers';

test('fichas técnicas: a busca encontra uma receita e avisa quando não há resultado', async ({ page }) => {
  await entrarComoNutricionista(page);
  await page.getByRole('complementary').getByRole('button', { name: 'Fichas Técnicas' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Fichas Técnicas');

  // O nome vem da própria tela: o Lab é compartilhado e as receitas podem mudar.
  const receitas = page.getByRole('main').getByRole('article').getByRole('heading', { level: 3 });
  const nomeDaReceita = await receitas.first().innerText();
  const busca = page.getByPlaceholder('Buscar receita ou POP...');

  await busca.fill('receita-que-nao-existe-xyz');
  await expect(page.getByText('Nenhuma ficha técnica encontrada')).toBeVisible();
  await expect(receitas).toHaveCount(0);

  await busca.fill(nomeDaReceita);
  await expect(receitas.filter({ hasText: nomeDaReceita }).first()).toBeVisible();
});
