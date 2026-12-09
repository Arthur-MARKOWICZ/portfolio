import { test, expect } from '@playwright/test';

const pages = ['', 'cursos/', 'projetos/controle-de-rotina/', 'projetos/controle-de-gastos/'];

for (const lang of ['pt', 'en']) {
  for (const p of pages) {
    test(`metadados em /${lang}/${p}`, async ({ page }) => {
      await page.goto(`/${lang}/${p}`);
      const meta = (sel: string) => page.locator(sel).getAttribute('content');
      expect((await page.title()).length).toBeGreaterThan(3);
      expect((await meta('meta[name="description"]'))?.length).toBeGreaterThan(10);
      for (const k of ['og:title', 'og:description', 'og:image']) expect(await meta(`meta[property="${k}"]`), k).toBeTruthy();
      const other = lang === 'pt' ? 'en' : 'pt';
      await expect(page.locator(`link[rel="alternate"][hreflang="${other === 'en' ? 'en' : 'pt-BR'}"]`)).toHaveAttribute('href', new RegExp(`/${other}/${p}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    });
  }
}

for (const lang of ['pt', 'en']) {
  test(`título e descrição de /${lang}/cursos/ são próprios`, async ({ page }) => {
    const read = async (p: string) => {
      await page.goto(`/${lang}/${p}`);
      return [await page.title(), await page.locator('meta[name="description"]').getAttribute('content')];
    };
    const [title, desc] = await read('cursos/');
    for (const other of ['', 'projetos/controle-de-rotina/']) {
      const [t, d] = await read(other);
      expect(title, `title vs /${other}`).not.toBe(t);
      expect(desc, `description vs /${other}`).not.toBe(d);
    }
  });
}

test('imagem OG existe', async ({ request }) => {
  const r = await request.get('/og.png');
  expect(r.headers()['content-type']).toContain('image/png');
});

test('sitemap lista PT e EN', async ({ request }) => {
  const idx = await (await request.get('/sitemap-index.xml')).text();
  const loc = idx.match(/<loc>([^<]+)<\/loc>/)![1]!;
  const xml = await (await request.get(new URL(loc).pathname)).text();
  for (const l of ['pt', 'en'])
    for (const p of pages) expect(xml, `/${l}/${p}`).toContain(`/${l}/${p}</loc>`);
});

test('nenhum cookie e nenhum banner', async ({ page, context }) => {
  for (const u of ['/pt/', '/en/', '/pt/projetos/controle-de-rotina/', '/pt/cursos/']) await page.goto(u);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => document.cookie)).toBe('');
  await page.goto('/pt/');
  await expect(page.getByText(/cookie|consentimento/i)).toHaveCount(0);
  await expect(page.locator('[role="dialog"], [aria-modal="true"]')).toHaveCount(0);
});
