const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { DashboardHeadersPage } = require('../pages/dashboardHeadersPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const dashboardHeadersData = require('../fixtures/dashboardHeadersData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.dashboardHeadersPage = new DashboardHeadersPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('the user navigate to dashboardURL Header Page', async function () {
   await this.page.waitForTimeout(8000);
    await this.dashboardHeadersPage.clickDashboardHeadersModule();

});

Then('Verify dashboard header page functionality', async function () {
  await this.page.waitForTimeout(8000);
  await this.dashboardHeadersPage.addHeader();
  console.log('Clicking plus icon button...');
  await this.page.waitForTimeout(8000);

  await this.dashboardHeadersPage.checkbox();
  await this.dashboardHeadersPage.saveButton();
  await this.page.waitForTimeout(6000);
  //await this.page.dashboardHeadersPage.uploadFile();
  //await this.page.waitForTimeout(70000);
  //await this.dashboardHeadersPage.input(dashboardHeadersData.titlename, dashboardHeadersData.bodyname);
    //console.log('Login process complete.');
  //await this.dashboardHeadersPage.headerBody(dashboardHeadersData.bodyname);
  

  await this.page.dashboardHeadersPage.title(dashboardHeadersData.titlename);

  console.log('The page navigates to manage dashbaord header');
 // await this.dashboardHeadersPage.uploadFile();

 // await this.dashboardHeadersPage.headerBody(dashboardHeadersData.bodyname);


});

