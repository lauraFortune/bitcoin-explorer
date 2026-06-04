
import { test, expect } from '@playwright/test';

test('home page loads and shows the disconnected state', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    // status label should start as 'Disconnected'
    await expect(page.locator('#status-label')).toHaveText('Disconnected');
    // Block counter starts at zer0
    await expect(page.locator('#blockCounter')).toHaveText('0');
});

test('core connection controls render', async ({ page }) => {
    await page.goto('http://localhost:3000/')
    await expect(page.locator('#dns-seed')).toBeVisible();
    await expect(page.locator('#ip-address')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Connect' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
});