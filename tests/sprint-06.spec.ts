import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/work/', '/work/sawa/', '/work/petsense/', '/about/', '/contact/', '/resume/', '/design-system/', '/404.html'];
for (const width of [320, 360, 375, 390, 414, 480, 768, 820, 1024, 1280, 1440, 1920]) {
  test(`routes, assets, layout and accessibility at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route).toBe(true);
      for (const image of await page.locator('img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty('complete', true);
        expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth), route).toBeGreaterThan(0);
      }
      if ([320, 768, 1440].includes(width)) {
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa', 'best-practice']).analyze();
        expect(results.violations, route + JSON.stringify(results.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })))).toEqual([]);
      }
      await page.evaluate(() => scrollTo(0, 0));
      if ([390, 768, 1440].includes(width)) await page.screenshot({ path: `test-results/screenshots/${testInfo.project.name}-${width}-${route.replaceAll('/', '_') || 'home'}.png`, fullPage: true });
    }
    expect(errors).toEqual([]);
  });
}

test('all local links, fragments, metadata and privacy boundaries', async ({ page, request }) => {
  const urls = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    if (route === '/' || route === '/about/') await expect(page.locator('body')).not.toContainText('Field training programme');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S+/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    for (const href of await page.locator('a[href]').evaluateAll(elements => elements.map(e => e.getAttribute('href')!))) {
      if (href.startsWith('#')) expect(await page.locator(`[id="${decodeURIComponent(href.slice(1))}"]`).count(), route + href).toBe(1);
      if (href.startsWith('/')) urls.add(href);
      expect(href).not.toMatch(/^javascript:/i);
    }
    expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, cookies: document.cookie }))).toEqual({ local: 0, session: 0, cookies: '' });
  }
  for (const url of urls) expect((await request.get(url)).status(), url).toBe(200);
  expect((await request.get('/does-not-exist/')).status()).toBe(404);
  expect((await request.get('/docs/Nooraldeen_Alnasarat_Resume.pdf')).headers()['content-type']).toContain('application/pdf');
});

test('drawer keyboard, focus restoration, navigation and breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Close navigation' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Resume' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close navigation' })).toBeFocused();
  for (const name of ['Home', 'Work', 'About', 'Contact', 'Resume']) {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name, exact: true })).toBeFocused();
  }
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await toggle.click();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator('dialog')).not.toBeVisible();
  expect(await page.locator('html').getAttribute('class')).not.toContain('drawer-open');
});

test('reflow at 200% text and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of routes) {
    await page.goto(route);
    await page.addStyleTag({ content: 'html{font-size:200%}' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route).toBe(true);
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      const sizes = [...document.querySelectorAll<HTMLElement>('body, body *')].map(element => ({ element, size: parseFloat(getComputedStyle(element).fontSize) }));
      for (const { element, size } of sizes) element.style.fontSize = `${size * 2}px`;
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route + ' full text-only zoom').toBe(true);
  }
});

test('touch navigation in portrait and landscape', async ({ browser, browserName, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: browserName !== 'firefox', deviceScaleFactor: 3 });
  try {
    const page = await context.newPage();
    await page.goto('/');
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true);
    await page.getByRole('button', { name: 'Open navigation' }).tap();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Work', exact: true }).tap();
    await expect(page).toHaveURL(/\/work\/$/);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.getByRole('button', { name: 'Open navigation' }).tap();
    const contact = page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Contact', exact: true });
    await contact.scrollIntoViewIfNeeded();
    await contact.tap();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(page.getByRole('link', { name: 'Send an email' })).toHaveAttribute('href', 'mailto:nooraldeen.alnasarat03@gmail.com');
  } finally { await context.close(); }
});
