const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { StorageTierMappingPage } = require('../pages/storageTierMappingPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.storageTierMappingPage = new StorageTierMappingPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('the user navigate to Storage Tier Mapping Page', async function () {
   await this.page.waitForTimeout(3000);
   await this.storageTierMappingPage.clickStorageTierModule();

});

Then('the user can able to add mapping', async function () {
  await this.page.waitForTimeout(8000);
  await this.storageTierMappingPage.addMapping();
  console.log('Clicking plus icon button...');
  await this.page.waitForTimeout(8000);

  await this.storageTierMappingPage.storageTie();
  await this.storageTierMappingPage.skuGroup();
  await this.page.waitForTimeout(8000);
  //await this.storageTierMappingPage.saveButton();
  await this.storageTierMappingPage.cancelButton();
  await this.page.waitForTimeout(6000);
  await this.storageTierMappingPage.pdf();
  
});

