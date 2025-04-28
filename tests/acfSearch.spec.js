const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { AcfSearchPage } = require('../pages/acfSearchPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const dashboardHeadersData = require('../fixtures/dashboardHeadersData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.acfSearchPage = new AcfSearchPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});

When('Navigates to Verify ACF search page', async function () {
   await this.page.waitForTimeout(8000);
    await this.acfSearchPage.clickAcfModule();
    await this.acfSearchPage.clickAcfSearchModule();
});

