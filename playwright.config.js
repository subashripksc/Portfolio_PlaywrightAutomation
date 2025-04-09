module.exports = {
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    headless: true,
    browserName: 'chromium',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on-first-retry',
    screenshot: 'on',
    baseURL: 'https://admin.devmgmt.blk/',
  },
  reporter: [['html', { outputFolder: 'playwright-report' }]],
 // globalSetup: 'features/support/setup.js',   // Ensure it's JS, not CJS
 // globalTeardown: 'features/support/globalTeardown.js', // Ensure it's JS, not CJS
};
