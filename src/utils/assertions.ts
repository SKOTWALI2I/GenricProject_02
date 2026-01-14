// assertions.ts
import { expect, Locator, Page } from '@playwright/test';

/* ------------------ Visibility Assertions ------------------ */

export async function expectVisible(
  locator: Locator,
  message = 'Element should be visible'
) {
  await expect(locator, message).toBeVisible();
}

export async function expectHidden(
  locator: Locator,
  message = 'Element should be hidden'
) {
  await expect(locator, message).toBeHidden();
}

export async function expectEnabled(
  locator: Locator,
  message = 'Element should be enabled'
) {
  await expect(locator, message).toBeEnabled();
}

export async function expectDisabled(
  locator: Locator,
  message = 'Element should be disabled'
) {
  await expect(locator, message).toBeDisabled();
}

/* ------------------ Text Assertions ------------------ */

export async function expectText(
  locator: Locator,
  text: string,
  message = 'Text should match'
) {
  await expect(locator, message).toHaveText(text);
}

export async function expectTextContains(
  locator: Locator,
  text: string,
  message = 'Text should contain value'
) {
  await expect(locator, message).toContainText(text);
}

export async function expectTextNotContains(
  locator: Locator,
  text: string,
  message = 'Text should not contain value'
) {
  await expect(locator, message).not.toContainText(text);
}

/* ------------------ Value & Attribute Assertions ------------------ */

export async function expectValue(
  locator: Locator,
  value: string,
  message = 'Input value should match'
) {
  await expect(locator, message).toHaveValue(value);
}

export async function expectAttribute(
  locator: Locator,
  attribute: string,
  value: string,
  message = 'Attribute value should match'
) {
  await expect(locator, message).toHaveAttribute(attribute, value);
}

/* ------------------ Count & Presence Assertions ------------------ */

export async function expectCount(
  locator: Locator,
  count: number,
  message = 'Element count should match'
) {
  await expect(locator, message).toHaveCount(count);
}

export async function expectPresent(
  locator: Locator,
  message = 'Element should be present'
) {
  await expect(locator, message).toHaveCount(1);
}

/* ------------------ Checkbox / Radio Assertions ------------------ */

export async function expectChecked(
  locator: Locator,
  message = 'Checkbox should be checked'
) {
  await expect(locator, message).toBeChecked();
}

export async function expectUnchecked(
  locator: Locator,
  message = 'Checkbox should be unchecked'
) {
  await expect(locator, message).not.toBeChecked();
}

/* ------------------ URL & Page Assertions ------------------ */

export async function expectUrlContains(
  page: Page,
  text: string,
  message = 'URL should contain text'
) {
  await expect(page, message).toHaveURL(new RegExp(text));
}

export async function expectTitle(
  page: Page,
  title: string,
  message = 'Page title should match'
) {
  await expect(page, message).toHaveTitle(title);
}

/* ------------------ State Assertions ------------------ */

export async function expectEditable(
  locator: Locator,
  message = 'Element should be editable'
) {
  await expect(locator, message).toBeEditable();
}

export async function expectReadonly(
  locator: Locator,
  message = 'Element should be readonly'
) {
  await expect(locator, message).toHaveAttribute('readonly', '');
}
/* ------------------ File / Upload Assertions ------------------ */

export async function expectFileUploaded(
  locator: Locator,
  fileName: string,
  message = 'File should be uploaded'
) {
  await expect(locator, message).toHaveValue(new RegExp(fileName));
}
