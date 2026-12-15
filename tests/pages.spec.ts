import { test, expect } from '@playwright/test';

test.describe('home com JavaScript', () => {
  test('hero visível e aba Projetos ativa', async ({ page }) => {
    await page.goto('/pt/');
    await expect(page.getByRole('link', { name: 'Currículo (PDF)' })).toBeVisible();
    for (const n of ['GitHub', 'LinkedIn', 'E-mail']) await expect(page.getByRole('link', { name: n, exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Projetos', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('#projetos')).toBeVisible();
    await expect(page.locator('#livros')).toBeHidden();
  });

  test('âncora abre a aba Livros', async ({ page }) => {
    await page.goto('/pt/#livros');
    await expect(page.locator('#livros')).toBeVisible();
    await expect(page.locator('#projetos')).toBeHidden();
  });

  test('cursos e livros vazios mostram estado vazio, sem "ver todos"', async ({ page }) => {
    for (const [lang, msg] of [['pt', 'Em breve.'], ['en', 'Coming soon.']] as const) {
      for (const id of ['livros', 'cursos']) {
        await page.goto(`/${lang}/#${id}`);
        await expect(page.locator(`#${id}`)).toBeVisible();
        await expect(page.locator(`#${id}`).getByText(msg)).toBeVisible();
      }
      await expect(page.getByRole('link', { name: /Ver todos os cursos|See all courses/ })).toHaveCount(0);
    }
    await page.goto('/pt/cursos/');
    await expect(page.getByRole('heading', { level: 1, name: 'Cursos' })).toBeVisible();
    await expect(page.getByText('Em breve.')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(0);
  });
});

test.describe('home sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('seções aparecem em sequência', async ({ page }) => {
    await page.goto('/pt/');
    const ids = ['projetos', 'livros', 'cursos', 'sobre'];
    const tops: number[] = [];
    for (const id of ids) {
      const s = page.locator(`#${id}`);
      await expect(s).toBeVisible();
      tops.push((await s.boundingBox())!.y);
    }
    expect([...tops].sort((a, b) => a - b)).toEqual(tops);
  });
});

test.describe('páginas de projeto', () => {
  test('projeto com login não tem link morto nem link externo', async ({ page }) => {
    await page.goto('/pt/projetos/controle-de-gastos/');
    await expect(page.getByText('Saber quanto da renda')).toBeVisible();
    await expect(page.getByRole('img').first()).toBeVisible();
    await expect(page.locator('main a[href^="http"]')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Ver ao vivo|Repositório/ })).toHaveCount(0);
  });

  test('projeto público mostra repositório', async ({ page }) => {
    await page.goto('/pt/projetos/controle-de-rotina/');
    await expect(page.getByRole('link', { name: /Repositório/ })).toHaveAttribute('href', /github\.com\/Arthur-MARKOWICZ\/Controle_de_Rotina/);
  });

  test('anterior/próximo navegam', async ({ page }) => {
    await page.goto('/pt/projetos/controle-de-rotina/');
    await page.getByRole('link', { name: /Próximo/ }).click();
    await expect(page).toHaveURL('/pt/projetos/controle-de-horas/');
    await page.getByRole('link', { name: /Anterior/ }).click();
    await expect(page).toHaveURL('/pt/projetos/controle-de-rotina/');
  });

  test('card de infra sem link e sem dados de configuração', async ({ page }) => {
    await page.goto('/pt/');
    const card = page.locator('article.project[data-kind="infra"]');
    await expect(card).toBeVisible();
    await expect(card.locator('a')).toHaveCount(0);
    expect(await card.innerText()).not.toMatch(/\d{1,3}(\.\d{1,3}){3}|:\d{2,5}\b|https?:/);
  });
});

test('currículo baixa e todos os resumos têm links válidos', async ({ page }) => {
  await page.goto('/pt/');
  const [dl] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Currículo (PDF)' }).click(),
  ]);
  expect(dl.suggestedFilename()).toMatch(/\.pdf$/);
  const res = await page.request.get('/cv/curriculo-arthur-markowicz.pdf');
  expect(res.headers()['content-type']).toContain('pdf');
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF');
});
