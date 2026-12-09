import { test, expect } from '@playwright/test';

const paths = ['', 'cursos/', 'projetos/controle-de-rotina/', 'projetos/controle-de-gastos/'];

for (const p of paths) {
  test(`rota existe em PT e EN: ${p || 'home'}`, async ({ page }) => {
    for (const lang of ['pt', 'en']) {
      const r = await page.goto(`/${lang}/${p}`);
      expect(r?.status(), `/${lang}/${p}`).toBe(200);
    }
  });
}

test('troca de idioma em página de projeto leva ao mesmo projeto', async ({ page }) => {
  await page.goto('/pt/projetos/controle-de-gastos/');
  await page.getByRole('navigation', { name: 'Idioma' }).getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL('/en/projetos/controle-de-gastos/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Controle de Gastos');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('livro só com PT aparece em PT em /en/ sem erro', async ({ page }) => {
  await page.goto('/en/#livros');
  const book = page.locator('article.book', { hasText: 'Livro de exemplo 3' });
  await expect(book).toContainText('uma frase sobre o que levei do livro 3');
  await expect(book.locator('[lang="pt"]').first()).toBeVisible();
  // livro com tradução aparece em EN
  await expect(page.locator('article.book', { hasText: 'Livro de exemplo 1' })).toContainText('a takeaway in English');
});
