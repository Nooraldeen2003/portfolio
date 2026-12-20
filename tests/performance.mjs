import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox'] });
await mkdir('docs/qa', { recursive: true });
try {
  for (const route of ['/', '/about/', '/work/', '/work/petsense/']) {
    const { lhr, report } = await lighthouse(`${process.env.BASE_URL || 'http://127.0.0.1:4321'}${route}`, {
      port: chrome.port, output: 'json', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    const name = route.replaceAll('/', '-') || 'home';
    await writeFile(`docs/qa/lighthouse${name}.json`, report);
    console.log(route, JSON.stringify({ scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, value]) => [key, value.score])), lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, failures: Object.values(lhr.audits).filter(a => a.score !== null && a.score < 1).map(a => ({ id: a.id, title: a.title, display: a.displayValue })) }));
  }
} finally { chrome.kill(); }
