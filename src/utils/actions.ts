// actions.ts
import { Locator } from '@playwright/test';

export async function fillField(locator: Locator, value: string) {
  await locator.fill(value);
}

export async function clickElement(locator: Locator) {
  await locator.click();
}
