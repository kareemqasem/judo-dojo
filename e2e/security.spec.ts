import { test, expect } from '@playwright/test';

test('production page carries a Content Security Policy', async ({ page }) => {
  await page.goto('/');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
});

test('a crafted backup colour cannot make the app contact another site', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', r => { if (!r.url().startsWith('http://localhost')) outside.push(r.url()); });
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('judo:v1:belts', JSON.stringify([
    { id: 'white', name: 'White', color: 'url(https://attacker.example/p)', requirements: ['rei'] },
    { id: 'yellow', name: 'Yellow', color: '#f2c200', requirements: ['o-goshi'] },
  ])));
  await page.goto('/#/library');
  await page.goto('/#/belts');
  await expect(page.locator('.belt-name').first()).toContainText('White');
  expect(outside).toEqual([]);
});

test('the policy blocks nothing the app itself needs', async ({ page }) => {
  const violations: string[] = [];
  page.on('console', m => { if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text()); });
  for (const h of ['', '#/library', '#/path', '#/basic/rei', '#/technique/osoto-gari', '#/terms', '#/study', '#/train', '#/belts', '#/history', '#/culture', '#/settings']) {
    await page.goto('/' + h);
    await page.locator('h1').first().waitFor();
  }
  await page.goto('/#/settings');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Save a backup/ }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.json$/);
  expect(violations).toEqual([]);
});
