/* env.config.ts */
import path from 'path';

const BASE_URL = 'https://www.saucedemo.com';

export const ENV = {
  /* ======================================================
   * ENVIRONMENT
   * ====================================================== */
  environment: process.env.TEST_ENV || 'qa',

  baseUrl: BASE_URL,

  /* ======================================================
   * APPLICATION PATHS / ROUTES
   * ====================================================== */
  app_paths: {
    login: '/',
    inventory: '/inventory.html',
    cart: '/cart.html',
    checkout: {
      stepOne: '/checkout-step-one.html',
      stepTwo: '/checkout-step-two.html',
      complete: '/checkout-complete.html',
    },
  },

  /* ======================================================
   * API ENDPOINTS (if applicable)
   * ====================================================== */
  api: {
    login: '/api/login',
    inventory: '/api/inventory',
    checkout: '/api/checkout',
  },

  /* ======================================================
   * USERS / CREDENTIALS
   * ====================================================== */
  credentials: {
    standardUser: {
      username: 'standard_user',
      password: 'secret_sauce',
      role: 'standard',
    },
    lockedOutUser: {
      username: 'locked_out_user',
      password: 'secret_sauce',
      role: 'locked',
    },
    problemUser: {
      username: 'problem_user',
      password: 'secret_sauce',
      role: 'problem',
    },
  },

  /* ======================================================
   * TIMEOUTS & RETRIES
   * ====================================================== */
  timeouts: {
    implicit: 5000,
    explicit: 10000,
    pageLoad: 30000,
  },

  retries: {
    testRetryCount: 2,
    flakyRetryCount: 3,
  },

  /* ======================================================
   * BROWSER / TEST SETTINGS
   * ====================================================== */
  browser: {
    name: 'chrome',
    headless: false,
    windowSize: {
      width: 1920,
      height: 1080,
    },
  },

  /* ======================================================
   * REPORTING & LOGGING
   * ====================================================== */
  reporting: {
    screenshotsOnFailure: true,
    videoRecording: false,
    reportPath: './reports',
  },

  /* ======================================================
   * FEATURE FLAGS
   * ====================================================== */
  flags: {
    enableVisualTesting: false,
    enableApiMocks: false,
  },
  /* ======================================================
   * Paths
   * ====================================================== */
  paths: {
    excel: path.resolve(
      process.cwd(),
      'src/test-data/Excel/Testdata.xlsx'
    ),
  },
  /** ✅ Dynamic toggle for test artifacts */
  artifacts: {
    video: process.env.VIDEO === 'true' || false,
    screenshots: process.env.SCREENSHOTS === 'true' || true,
  },
};
