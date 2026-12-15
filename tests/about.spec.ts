import { test, expect } from '@playwright/test';

for (const [lang, alt] of [['pt', 'Foto de Arthur Markowicz Lopes'], ['en', 'Photo of Arthur Markowicz Lopes']] as const) {
  test(`Sobre com foto local em /${lang}/`, async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost:4321')) external.push(r.url()); });
    await page.goto(`/${lang}/#sobre`);
    const img = page.locator('#sobre img');
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute('alt', alt);
    expect(await img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    expect(await img.getAttribute('src')).toMatch(/^\//);
    expect(external).toEqual([]);
  });
}

for (const lang of ['pt', 'en']) {
  test(`og:image aponta para og.png 1200x630 em /${lang}/`, async ({ page, request }) => {
    await page.goto(`/${lang}/`);
    expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toMatch(/\/og\.png$/);
    const buf = await (await request.get('/og.png')).body();
    expect([buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([1200, 630]);
  });
}
