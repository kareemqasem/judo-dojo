import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const axeSrc = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
// The app's Content Security Policy blocks injected scripts (as it should), so the scanner needs to bypass it.
test.use({ bypassCSP: true });

const PAGES = ['', '#/library', '#/path', '#/basic/rei', '#/basic/tsugi-ashi', '#/technique/osoto-gari', '#/terms', '#/study', '#/train', '#/belts', '#/history', '#/culture', '#/settings'];

for (const h of PAGES) {
  test(`no accessibility violations on ${h || 'home'}`, async ({ page }) => {
    await page.goto('/' + h);
    await page.locator('h1').first().waitFor();
    await page.addScriptTag({ content: axeSrc });
    const v = await page.evaluate(async () => (await (window as any).axe.run()).violations.map((x: any) => `${x.id}: ${x.nodes[0].html.slice(0, 80)}`));
    expect(v).toEqual([]);
  });
}

test('swipe cards work with the keyboard', async ({ page }) => {
  await page.goto('/#/technique/osoto-gari');
  const track = page.getByRole('region', { name: /steps/i });
  await track.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('button', { name: 'Go to step 2' })).toHaveAttribute('aria-current', 'step');
  await page.getByRole('button', { name: 'Go to step 4' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Go to step 4' })).toHaveAttribute('aria-current', 'step');
});

test('pictures describe the actual step', async ({ page }) => {
  await page.goto('/#/basic/ushiro-ukemi');
  await expect(page.getByRole('img', { name: /Ushiro-ukemi, step 1: Sit/ })).toHaveCount(1);
  await page.goto('/#/technique/osoto-gari');
  await expect(page.getByRole('img', { name: /Ōsoto-gari, step 1/ }).first()).toBeAttached();
});

test('inputs have real labels and chips say if they are on', async ({ page }) => {
  await page.goto('/#/technique/osoto-gari');
  await expect(page.getByLabel('My notes')).toBeVisible();
  await expect(page.getByLabel('Video link')).toBeVisible();
  await page.goto('/#/terms');
  await expect(page.getByLabel('Search terms')).toBeVisible();
  await expect(page.getByRole('button', { name: 'All', pressed: true })).toBeVisible();
  await page.goto('/#/technique/osoto-gari');
  await expect(page.getByRole('button', { name: 'black', pressed: true })).toBeVisible();
});
