const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LicensingPage } = require('../pages/licensingPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const licensingData = require('../fixtures/licensingData.json');
 
Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.licensingPage = new LicensingPage(this.page);
    this.loginPage = new LoginPage(this.page);
});
 
 
Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});
 
When('the user navigate to Licensing Page', async function () {
   await this.page.waitForTimeout(8000);
   await this.licensingPage.clickLicensingModule();
 
});
 
Then('the user navigate to Licenses Page', async function () {
  await this.page.waitForTimeout(8000);
  console.log('Clicking Mode button...');
  await this.licensingPage.clickLicensesModule();
  await this.page.waitForTimeout(8000);
  await this.licensingPage.mode();
  await this.licensingPage.editPrivileges(licensingData.validCredentials.licensesPassword);
  await this.licensingPage.loginButton();
  await this.licensingPage.cancelButton();
  await this.licensingPage.pdfButton();
});

Then('the user navigate to vSphere Licensing Page', async function () {
    
  await this.page.waitForTimeout(8000);
  await this.licensingPage.clickVsphereLicensingModule();
  await this.page.waitForTimeout(8000);
  await this.licensingPage.addEntry();
  });