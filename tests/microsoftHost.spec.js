const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { MicrosoftHostPage } = require('../pages/microsoftHostPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.microsoftHostPage = new MicrosoftHostPage(this.page);
    this.loginPage = new LoginPage(this.page);
});

Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('the user navigate to Microsoft Host Capacity Page', async function () {
   await this.page.waitForTimeout(5000);
    //await this.page.microsoftHostPage.clickMicrosoftHostModule(); 
    await this.microsoftHostPage.clickMicrosoftHostModule();

});

Then('the user can able to select Zones dropdown', async function () {
  await this.page.waitForTimeout(2000);
  await this.microsoftHostPage.selectZone();
});

Then('the user can able to select VCenter dropdown', async function () {
  await this.page.waitForTimeout(10000);
  //await this.microsoftHostPage.selectVcenter();

});

Then('the user can able to select Cluster dropdown', async function () {
  await this.page.waitForTimeout(10000);
  //await this.microsoftHostPage.selectCluster({ force: true });
  });
