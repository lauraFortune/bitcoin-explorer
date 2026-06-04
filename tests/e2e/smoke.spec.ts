
import { test, expect } from '@playwright/test';
import { ExplorerPage } from './pages/ExplorerPage';

test('home page loads in disconnected state', async ({ page }) => {
  const explorer = new ExplorerPage(page)
  await explorer.goto();
  await explorer.expectDisconnectedState();
});

test('core connection controls render', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#dns-seed')).toBeVisible();
  await expect(page.locator('#ip-address')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Connect' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
});