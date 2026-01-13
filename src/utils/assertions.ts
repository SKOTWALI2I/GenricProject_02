// assertions.ts

import { expect, Locator } from '@playwright/test';

export async function expectVisible(locator: Locator, message = 'Element should be visible') {
  await expect(locator, message).toBeVisible();
}

export async function expectText(locator: Locator, text: string, message = 'Text should match') {
  await expect(locator, message).toHaveText(text);
}
