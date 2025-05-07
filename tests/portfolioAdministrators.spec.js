const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { PortfolioAdminPage } = require('../pages/portfolioAdminPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const portfolioAdminData = require('../fixtures/portfolioAdminData.json');
 
Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.portfolioAdminPage = new PortfolioAdminPage(this.page);
    this.loginPage = new LoginPage(this.page);
});
 
 
Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});
 
When('Navigate to Portfolio Administrator Page', async function () {
   await this.page.waitForTimeout(8000);
   await this.portfolioAdminPage.clickPortfolioAdminModule();
 
});
 
Then('Verify Add New Administrator page functionality', async function () {
  await this.page.waitForTimeout(8000);
  console.log('Clicking plus icon...');
  await this.portfolioAdminPage.addnewAdmin();
  await this.page.waitForTimeout(8000);
  console.log('Adding New Admin...');
  await this.portfolioAdminPage.login(portfolioAdminData.validCredentials.email, portfolioAdminData.validCredentials.firstName, portfolioAdminData.validCredentials.lastName);
  await this.portfolioAdminPage.pictureUpload();
  await this.portfolioAdminPage.recoveryButton();
  await this.portfolioAdminPage.activeButton();
  await this.portfolioAdminPage.addButton();
  //await this.portfolioAdminPage.cancelButton();

 
});
 
Then('Verify Edit Administrator page functionality', async function () {
   
   
});
 
