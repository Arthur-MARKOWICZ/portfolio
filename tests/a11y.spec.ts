import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const urls = ['/pt/', '/en/', '/pt/cursos/', '/en/cursos/', '/pt/projetos/controle-de-rotina/', '/en/projetos/controle-de-gastos/'];
const hashes = ['', '#livros', '#cursos', '#sobre'];

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`axe (${scheme})`, () => {
    test.use({ colorScheme: scheme });
    for (const u of urls) {
      for (const h of u.endsWith('/pt/') || u.endsWith('/en/') ? hashes : ['']) {
        test(`${u}${h}`, async ({ page }) => {
          await page.goto(u + h);
          const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
          expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
        });
      }
    }
  });
}

test('teclado: abas e links alcançáveis com foco visível', async ({ page }) => {
  await page.goto('/pt/');
  const seen = new Set<string>();
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      return { text: el.textContent?.trim() ?? '', outline: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 };
    });
    expect(info.outline, info.text).toBe(true);
    seen.add(info.text);
  }
  for (const n of ['Projetos', 'Livros', 'Cursos', 'Sobre', 'Currículo (PDF)', 'GitHub', 'LinkedIn', 'E-mail']) expect(seen, n).toContain(n);
});

test('imagens têm alt e não há rolagem horizontal', async ({ page }) => {
  for (const u of urls) {
    for (const h of u === '/pt/' ? hashes : ['']) {
      await page.goto(u + h);
      const imgs = await page.locator('img').evaluateAll((els) => els.map((e) => e.getAttribute('alt')));
      for (const alt of imgs) expect(alt?.trim(), u).toBeTruthy();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${u}${h}`).toBeLessThanOrEqual(0);
    }
  }
});
