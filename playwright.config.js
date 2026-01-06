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
    baseURL: 'https://bpadmin.devmgmt.blk/',
  },
  reporter: [['html', { outputFolder: 'playwright-report' }]],
 
};
