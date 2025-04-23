const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { RecoveryTestPage } = require('../pages/recoveryTestPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.recoveryTestPage = new RecoveryTestPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('the user navigate to Recover Test Page', async function () {
   await this.page.waitForTimeout(8000);
    await this.recoveryTestPage.clickRecoveryTestModule();

});

Then('Verify Recovery Test page Functionality', async function () {
  await this.page.waitForTimeout(2000);
  await this.recoveryTestPage.csvButton();
  console.log('Clicking CSV button...');
});

