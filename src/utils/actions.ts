// actions.ts
import { Locator, Page } from '@playwright/test';

/* ------------------ Basic Actions ------------------ */

export async function fillField(locator: Locator, value: string) {
  await locator.fill(value);
}

export async function clearField(locator: Locator) {
  await locator.fill('');
}

export async function typeText(locator: Locator, value: string) {
  await locator.type(value);
}

export async function clickElement(locator: Locator) {
  await locator.click();
}

export async function forceClick(locator: Locator) {
  await locator.click({ force: true });
}

export async function doubleClick(locator: Locator) {
  await locator.dblclick();
}

export async function hoverOn(locator: Locator) {
  await locator.hover();
}

/* ------------------ Keyboard Actions ------------------ */

export async function pressKey(locator: Locator, key: string) {
  await locator.press(key);
}

export async function pressKeyOnPage(page: Page, key: string) {
  await page.keyboard.press(key);
}

/* ------------------ Visibility & State ------------------ */

export async function isVisible(locator: Locator): Promise<boolean> {
  return locator.isVisible();
}

export async function isHidden(locator: Locator): Promise<boolean> {
  return locator.isHidden();
}

export async function isEnabled(locator: Locator): Promise<boolean> {
  return locator.isEnabled();
}

export async function isDisabled(locator: Locator): Promise<boolean> {
  return locator.isDisabled();
}

/* ------------------ Wait Actions ------------------ */

export async function waitForVisible(locator: Locator, timeout = 5000) {
  await locator.waitFor({ state: 'visible', timeout });
}

export async function waitForHidden(locator: Locator, timeout = 5000) {
  await locator.waitFor({ state: 'hidden', timeout });
}

/* ------------------ Dropdown Actions ------------------ */

export async function selectByValue(locator: Locator, value: string) {
  await locator.selectOption(value);
}

export async function selectByLabel(locator: Locator, label: string) {
  await locator.selectOption({ label });
}

/* ------------------ Scroll & View ------------------ */

export async function scrollIntoView(locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
}

/* ------------------ File Upload ------------------ */

export async function uploadFile(locator: Locator, filePath: string) {
  await locator.setInputFiles(filePath);
}

/* ------------------ Text & Attribute ------------------ */

export async function getText(locator: Locator): Promise<string> {
  return (await locator.textContent()) ?? '';
}

export async function getInputValue(locator: Locator): Promise<string> {
  return locator.inputValue();
}

export async function getAttribute(locator: Locator, name: string): Promise<string | null> {
  return locator.getAttribute(name);
}

/* ------------------ Checkbox & Radio ------------------ */

export async function check(locator: Locator) {
  await locator.check();
}

export async function uncheck(locator: Locator) {
  await locator.uncheck();
}

/* ------------------ Count ------------------ */

export async function getCount(locator: Locator): Promise<number> {
  return locator.count();
}
export async function rightClick(locator: Locator) {
  await locator.click({ button: 'right' });
}

export async function clickWithDelay(locator: Locator, delay = 300) {
  await locator.click({ delay });
}

export async function clickIfVisible(locator: Locator) {
  if (await locator.isVisible()) {
    await locator.click();
  }
}

export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('load');
}

export async function waitForNetworkIdle(page: Page) {
  await page.waitForLoadState('networkidle');
}

export async function getFrameLocator(page: Page, selector: string) {
  return page.frameLocator(selector);
}

export async function getAllTexts(locator: Locator): Promise<string[]> {
  return locator.allTextContents();
}

export async function clickByIndex(locator: Locator, index: number) {
  await locator.nth(index).click();
}

export async function clickWhenEnabled(locator: Locator, timeout = 5000) {
  await locator.waitFor({ state: 'attached', timeout });
  if (await locator.isEnabled()) {
    await locator.click();
  } else {
    throw new Error('Element is disabled');
  }
}

export async function fillAndVerify(locator: Locator, value: string) {
  await locator.fill(value);
  const actual = await locator.inputValue();
  if (actual !== value) {
    throw new Error(`Value mismatch. Expected: ${value}, Found: ${actual}`);
  }
}

export async function isPresent(locator: Locator): Promise<boolean> {
  return (await locator.count()) > 0;
}

export async function waitForCount(locator: Locator, count: number, timeout = 5000) {
  await locator.first().waitFor({ timeout });
  const actualCount = await locator.count();
  if (actualCount !== count) {
    throw new Error(`Expected count ${count} but found ${actualCount}`);
  }
}

/**
 * Returns the first locator from a collection that contains the given text
 */
export function getLocatorByText(locator: Locator, text: string): Locator {
  return locator.filter({ hasText: text }).first();
}
