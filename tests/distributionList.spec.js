const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { DistributionListPage } = require('../pages/distributionListPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const dashboardHeadersData = require('../fixtures/dashboardHeadersData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.distributionListPage = new DistributionListPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('Navigate to Distribution List Page', async function () {
   await this.page.waitForTimeout(8000);
    await this.distributionListPage.clickDistributionListModule();

});

Then('Verify that the user can able to create new Filter', async function () {
  await this.page.waitForTimeout(8000);
  console.log('Clicking plus Filter Name button...');
  await this.distributionListPage.filterName();
  console.log('Creating New Filter...');
  await this.page.waitForTimeout(10000);
  await this.distributionListPage.plusIcon();
 
});

Then('Verify that the user can able to select ACF Support type', async function () {
   
    
});

Then('Verify that the user can able to select Client type', async function () {
   
    
});

Then('Verify that the user can able to select Zone location', async function () {
    
    
});

Then('Verify that the user can able to select Managed Service', async function () {
   
    
});

Then('Verify that the user can able to select Support package', async function () {
    
    
});

Then('Verify that the user can able to select VDC TypeS', async function () {
   
    
});
  