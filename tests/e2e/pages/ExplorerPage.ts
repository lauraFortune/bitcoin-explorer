
import { Page, Locator, expect } from '@playwright/test';

export class ExplorerPage {
  readonly page: Page;
  readonly dnsSeedSelect: Locator;
  readonly ipAddressInput: Locator;
  readonly connectButton: Locator;
  readonly resetButton: Locator;
  readonly statusLabel: Locator;
  readonly statusDot: Locator;
  readonly blockCounter: Locator;
  readonly txCounter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dnsSeedSelect = page.locator('#dns-seed');
    this.ipAddressInput = page.locator('#ip-address');
    this.connectButton = page.locator('#connect-btn');
    this.resetButton = page.locator('#reset-button');
    this.statusLabel = page.locator('#status-label');
    this.statusDot = page.locator('#status-dot');
    this.blockCounter = page.locator('#blockCounter');
    this.txCounter = page.locator('#txCounter');
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectDisconnectedState() {
    await expect(this.statusLabel).toHaveText('Disconnected');
    await expect(this.statusDot).toHaveClass(/bg-pink/);
    await expect(this.blockCounter).toHaveText('0');
    await expect(this.txCounter).toHaveText('0');
  }
}