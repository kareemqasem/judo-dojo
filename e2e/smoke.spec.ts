import { test, expect } from '@playwright/test';

test('home shows the main sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Judo Dojo/ })).toBeVisible();
  for (const name of ['Technique Library', 'Terms', 'Flashcards', 'Belt Tracker', 'Training Journal', 'History'])
    await expect(page.getByRole('link', { name: new RegExp(name) }).first()).toBeVisible();
});

test('library search → detail → swipe schematic', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Technique Library/ }).click();
  await page.getByPlaceholder(/Search/).fill('osoto');
  await page.getByRole('link', { name: /Ōsoto-gari/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Ōsoto-gari' })).toBeVisible();
  await expect(page.locator('.schem-frame').first().getByText('1 / 5')).toBeVisible();
  await page.locator('.schem-track').evaluate(el => { el.scrollLeft = el.clientWidth; });
  await expect(page.getByRole('button', { name: 'Go to step 2' })).toHaveAttribute('aria-current', 'step');
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.getByRole('button', { name: 'Go to step 3' })).toHaveAttribute('aria-current', 'step');
});

test('study: answer one question', async ({ page }) => {
  await page.goto('/#/study');
  await page.getByRole('button', { name: 'Start session' }).click();
  await page.locator('.choice').first().click();
  await expect(page.locator('.choice.right')).toHaveCount(1);
  await page.getByRole('button', { name: /Next|Got it/ }).click();
  const cards = await page.evaluate(() => localStorage.getItem('judo:v1:cards'));
  expect(Object.keys(JSON.parse(cards!)).length).toBe(1);
});

test('journal entry persists after reload and boosts study', async ({ page }) => {
  await page.goto('/#/train');
  await page.getByRole('button', { name: /Log today/ }).click();
  await page.getByLabel(/What did you drill/).fill('uchikomi o-goshi 3x10');
  await page.getByPlaceholder(/Search to add/).fill('o-goshi');
  await page.getByRole('button', { name: '+ Ō-goshi' }).click();
  await page.getByRole('button', { name: 'Save session' }).click();
  await page.reload();
  await expect(page.getByText('uchikomi o-goshi 3x10')).toBeVisible();
  const cards = await page.evaluate(() => JSON.parse(localStorage.getItem('judo:v1:cards')!));
  expect(cards['o-goshi']).toBeTruthy();
});

test('app still loads with corrupted saved data', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => { localStorage.setItem('judo:v1:cards', 'garbage'); localStorage.setItem('judo:v1:journal', '{"x":1}'); localStorage.setItem('judo:v1:belts', '"nope"'); });
  for (const r of ['#/study', '#/train', '#/belts', '#/home']) {
    await page.goto('/' + r);
    await expect(page.locator('h1')).toBeVisible();
  }
});
