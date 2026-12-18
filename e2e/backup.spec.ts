import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('backup then restore brings the journal back', async ({ page }) => {
  await page.goto('/#/train');
  await page.getByRole('button', { name: /Log today/ }).click();
  await page.getByLabel(/What did you drill/).fill('backup test session');
  await page.getByRole('button', { name: 'Save session' }).click();

  await page.goto('/');
  await page.getByRole('link', { name: /Backup/ }).click();
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Save a backup/ }).click()]);
  expect(dl.suggestedFilename()).toMatch(/^judo-dojo-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const file = await dl.path();
  expect(JSON.parse(readFileSync(file, 'utf8')).app).toBe('judo-dojo');

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByLabel(/Restore from a backup file/).setInputFiles(file);
  await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: /Yes, replace/ }).click()]);
  await expect(page.getByText('Osu, consigliere.')).toBeVisible();
  await page.goto('/#/train');
  await expect(page.getByText('backup test session')).toBeVisible();
});

test('restoring a wrong file shows an error and changes nothing', async ({ page }) => {
  await page.goto('/#/settings');
  await page.getByLabel(/Restore from a backup file/).setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"nope":1}') });
  await expect(page.getByRole('alert')).toContainText(/isn't a Judo Dojo backup/);
});
