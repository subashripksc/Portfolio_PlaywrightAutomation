const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { InvoicePage } = require('../pages/invoicePage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const headsupData = require('../fixtures/headsupData.json');
 
Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.invoicePage = new InvoicePage(this.page);
    this.loginPage = new LoginPage(this.page);
});
 
 
Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});
 
When('Navigate to Invoices Page and verify its functionality', async function () {
   await this.page.waitForTimeout(30000);
   await this.invoicePage.clickInvoiceManagementModule();
   await this.invoicePage.clickInvoicesModule();
   await this.invoicePage.csv();
   await this.invoicePage.type();
   await this.invoicePage.type();
   await this.invoicePage.export();


 
});
 
Then('Verify Cost Analysis Page Functionality', async function () {
  await this.page.waitForTimeout(8000);
  await this.invoicePage.clickAlertsModule();
  
 
});

Then('Verify Product Adoption Page Functionality', async function () {  
  await this.page.waitForTimeout(8000);
  await this.invoicePage.exportCSV();
  await this.invoicePage.clickStatusButton();
  await this.invoicePage.active();
  });

  Then('Verify Contract Overview Page Functionality', async function () {  
  await this.page.waitForTimeout(8000);
  await this.invoicePage.exportCSV();
  await this.invoicePage.clickStatusButton();
  await this.invoicePage.active();
  });