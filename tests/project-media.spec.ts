import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('desktop previews cycle on hover and return to original branding', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/work/');
  const pet = page.locator('.project-preview--petsense');
  await pet.scrollIntoViewIfNeeded();
  await expect(pet).toHaveAttribute('data-active', '-1');
  await pet.locator('.media-stage').hover();
  await expect(pet).toHaveAttribute('data-active', '0');
  await expect(pet).toHaveAttribute('data-active', '1', { timeout: 4500 });
  await expect(pet).toHaveAttribute('data-active', '2', { timeout: 4500 });
  await page.mouse.move(0, 0);
  await expect(pet).toHaveAttribute('data-active', '-1');
  const sawa = page.locator('.project-preview--sawa');
  await sawa.locator('.media-stage').hover();
  await expect(sawa).toHaveAttribute('data-active', '0');
  await expect(sawa.locator('.media-frame img')).toHaveAttribute('src', '/images/media/sawa-desktop.png');
  await page.mouse.move(0, 0);
  await expect(sawa).toHaveAttribute('data-active', '-1');
});

test('reduced motion uses static previews with keyboard controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/');
  const pet = page.locator('.project-preview--petsense');
  await pet.locator('.media-stage').hover();
  await expect(pet).toHaveAttribute('data-active', '0');
  await page.waitForTimeout(3100); // Verify that no automatic timer advances in reduced-motion mode.
  await expect(pet).toHaveAttribute('data-active', '0');
  await pet.getByRole('button', { name: 'Next PetSense preview' }).focus();
  await page.keyboard.press('Enter');
  await expect(pet).toHaveAttribute('data-active', '1');
  await page.keyboard.press('Escape');
  await expect(pet).toHaveAttribute('data-active', '-1');
  await expect(pet.getByRole('button', { name: 'Preview screens — PetSense' })).toBeFocused();
});

test('touch previews remain manual and do not interfere with case-study links', async ({ browser, browserName, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: browserName !== 'firefox' });
  try {
    const page = await context.newPage();
    await page.goto('/work/');
    const pet = page.locator('.project-preview--petsense');
    await pet.getByRole('button', { name: 'Preview screens — PetSense' }).tap();
    await expect(pet).toHaveAttribute('data-active', '0');
    await pet.getByRole('button', { name: 'Next PetSense preview' }).tap();
    await expect(pet).toHaveAttribute('data-active', '1');
    await expect(page).toHaveURL(/\/work\/$/);
    await pet.getByRole('button', { name: 'Show logo — PetSense' }).tap();
    await expect(pet).toHaveAttribute('data-active', '-1');
    await pet.getByRole('link', { name: 'Explore PetSense case study' }).tap();
    await expect(page).toHaveURL(/\/work\/petsense\/$/);
  } finally { await context.close(); }
});

test('supplied screenshots remain complete, galleries are grouped and portraits retain color', async ({ page }, testInfo) => {
  // This matrix visits 20 pages and runs 10 axe scans per browser; allow slower review laptops.
  test.setTimeout(240_000);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ['/', '/work/', '/about/', '/work/petsense/', '/work/sawa/']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route + width).toBe(true);
      if (route === '/' || route === '/about/') expect(await page.locator('.portrait-photo').evaluate(element => getComputedStyle(element).filter)).toBe('none');
      if (route.includes('/work/') && route !== '/work/') {
        expect(await page.locator('.case-showcase').evaluateAll(frames => frames.every(frame => {
          const bounds = frame.getBoundingClientRect();
          return [...frame.querySelectorAll('.screen-panel')].every(panel => panel.getBoundingClientRect().bottom <= bounds.bottom + 1);
        })), route + ' captions remain inside their frame').toBe(true);
        const shots = page.locator('.screen-zoom img');
        for (const image of await shots.all()) {
          await image.scrollIntoViewIfNeeded();
          await expect(image).toHaveJSProperty('complete', true);
          expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
          expect(await image.evaluate(element => getComputedStyle(element).objectFit)).toBe('contain');
          await expect(image).toHaveAttribute('src', /\/images\/media\//);
        }
        if (route === '/work/petsense/') {
          await expect(page.locator('.case-intro .screen-panel')).toHaveCount(3);
          await expect(page.locator('.storyboard-group')).toHaveCount(2);
          await expect(page.locator('img[src*="profile"]')).toHaveCount(0);
        }
      }
      if ([390, 1440].includes(width)) {
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(result.violations, route + JSON.stringify(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })))).toEqual([]);
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `test-results/media-${testInfo.project.name}-${width}-${route.replaceAll('/', '_')}.png`, fullPage: true });
      }
    }
  }
});
