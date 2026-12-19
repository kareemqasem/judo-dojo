import { test, expect } from '@playwright/test';

test('library opens on my belt (white) with basics first', async ({ page }) => {
  await page.goto('/#/library');
  const white = page.locator('.belt.mine');
  await expect(white).toContainText('White');
  await expect(white.locator('.group-h').first()).toHaveText('Foundations');
  await expect(white.locator('.row').first()).toContainText('Rei');
  await expect(page.getByRole('link', { name: /White belt path — step 1 of 8/ })).toBeVisible();
});

test('practising a basic ticks it and advances the white belt path', async ({ page }) => {
  await page.goto('/#/path');
  await expect(page.locator('.path-step.current')).toContainText('Rei');
  await page.locator('.path-step.current').getByRole('link', { name: 'Rei' }).click();
  await expect(page.locator('h1')).toHaveText('Rei');
  await expect(page.locator('.schem-frame')).toHaveCount(3);
  await page.getByRole('button', { name: 'Mark as practised' }).click();
  await expect(page.getByRole('button', { name: /Practised/ })).toBeVisible();
  await page.getByRole('link', { name: /Back to the white belt path/ }).click();
  await expect(page.locator('.path-step').first()).toHaveClass(/done/);
  await expect(page.locator('.path-step.current')).toContainText('Shizentai');
  // the tick is shared with the Belt Tracker
  await page.goto('/#/belts');
  await page.getByRole('button', { name: /White/ }).click();
  await expect(page.getByRole('checkbox').first()).toBeChecked();
});

test('changing my belt reorders the library and search spans basics', async ({ page }) => {
  await page.goto('/#/library');
  await page.getByLabel('My belt:').selectOption('green');
  await expect(page.locator('.belt').first()).toContainText('Green');
  await expect(page.getByRole('link', { name: /White belt path/ })).toHaveCount(0);
  await page.getByLabel('Search techniques and basics').fill('ukemi');
  await expect(page.locator('.row').first()).toContainText('Ushiro-ukemi');
});

test('an old saved syllabus without white belt is migrated', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('judo:v1:belts', JSON.stringify([{ id: 'yellow', name: 'Yellow', color: '#f2c200', requirements: ['o-goshi', 'uki-goshi'] }])));
  await page.goto('/#/belts');
  await expect(page.locator('.belt-name').first()).toContainText('White');
  await page.getByRole('button', { name: /Yellow/ }).click();
  await expect(page.locator('.req')).toHaveCount(1);
});
