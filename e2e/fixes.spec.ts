import { test, expect, type Page } from '@playwright/test';
import { techniques } from '../src/data/techniques';
import { GROUP_LABELS } from '../src/data/types';

/** Work out the right answer from the question text, using the app's own data. */
async function correctAnswer(page: Page): Promise<string> {
  const prompt = (await page.locator('.qprompt').textContent())!;
  const quoted = prompt.match(/“(.+)”/)![1];
  const byName = techniques.find(t => t.name === quoted);
  if (prompt.startsWith('What does')) return byName!.meaning;
  if (prompt.startsWith('Which group')) return GROUP_LABELS[byName!.group];
  return techniques.find(t => t.meaning === quoted)!.name;
}

test('wrong-shape saved data never blanks the app', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('judo:v1:journal', '[null,{}]');
    localStorage.setItem('judo:v1:belts', '[{}]');
    localStorage.setItem('judo:v1:gi', '"red"');
  });
  for (const r of ['#/train', '#/belts', '#/technique/osoto-gari', '#/technique/%E0']) {
    await page.goto('/' + r);
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('"Too easy" grades the card once (new card → 1 day, not 6)', async ({ page }) => {
  await page.goto('/#/study');
  await page.getByRole('button', { name: 'Start session' }).click();
  const answer = await correctAnswer(page);
  await page.locator('.choice').filter({ hasText: new RegExp('^' + answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).click();
  await page.getByRole('button', { name: 'Too easy' }).click();
  const cards = await page.evaluate(() => JSON.parse(localStorage.getItem('judo:v1:cards')!));
  const c = Object.values(cards)[0] as any;
  expect(c.reps).toBe(1);
  expect(c.interval).toBe(1);
});

test('"Quiz me on this" moves the card forward once, not three times', async ({ page }) => {
  await page.goto('/#/study/technique/osoto-gari');
  for (let i = 0; i < 3; i++) {
    const answer = await correctAnswer(page);
    await page.locator('.choice').filter({ hasText: answer }).first().click();
    await page.getByRole('button', { name: /Next|Got it/ }).click();
  }
  const cards = await page.evaluate(() => JSON.parse(localStorage.getItem('judo:v1:cards')!));
  expect(cards['osoto-gari'].reps).toBeLessThanOrEqual(1);
});

test('notes stay with their own technique when switching directly', async ({ page }) => {
  await page.goto('/#/technique/osoto-gari');
  await page.getByPlaceholder(/What coach told you/).fill('osoto note');
  await page.evaluate(() => { location.hash = '#/technique/o-goshi'; });
  await expect(page.getByRole('heading', { name: 'Ō-goshi' })).toBeVisible();
  await expect(page.getByPlaceholder(/What coach told you/)).toHaveValue('');
  const stored = await page.evaluate(() => [localStorage.getItem('judo:v1:notes:osoto-gari'), localStorage.getItem('judo:v1:notes:o-goshi')]);
  expect(stored).toEqual(['"osoto note"', null]);
});

test('form fields are at least 16px so iPhone does not zoom', async ({ page }) => {
  await page.goto('/#/technique/osoto-gari');
  const size = await page.getByPlaceholder(/What coach told you/).evaluate(el => parseFloat(getComputedStyle(el).fontSize));
  expect(size).toBeGreaterThanOrEqual(16);
});
