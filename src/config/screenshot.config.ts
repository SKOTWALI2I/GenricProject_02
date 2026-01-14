export enum ScreenshotMode {
  OFF = '0',
  ALL = '1',
  FAILURE = '2',
}

export const SCREENSHOT_MODE: ScreenshotMode =
  (process.env.SCREENSHOT_FLAG as ScreenshotMode) ??
  ScreenshotMode.FAILURE;

export const shouldScreenshotOnSuccess = (): boolean =>
  SCREENSHOT_MODE === ScreenshotMode.ALL;

export const shouldScreenshotOnFailure = (): boolean =>
  SCREENSHOT_MODE === ScreenshotMode.ALL ||
  SCREENSHOT_MODE === ScreenshotMode.FAILURE;
