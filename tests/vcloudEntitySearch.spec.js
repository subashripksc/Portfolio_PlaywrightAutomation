const { Given, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { VCloudEntitySearchPage } = require('../pages/vcloudEntitySearchPage.js');
const entitySearchData = require('../fixtures/entitySearchData.json');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
  await this.launchBrowser();
  await this.newPage();
  this.vcloudEntitySearchPage = new VCloudEntitySearchPage(this.page);
  this.loginPage = new LoginPage(this.page);
});

Given("the user navigates to the vCloudEntity Search module", async function () {
 
 await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
  await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
  await this.page.waitForLoadState('networkidle');
  //await this.page.goto(entitySearchData.entitySearchURL, { waitUntil: 'load', timeout: 60000 });
  await this.vcloudEntitySearchPage.clickVCloudModule(); 
});

Then("the user can select the Client dropdown", async function () {
  await this.vcloudEntitySearchPage.selectClient();
});

Then("the user can select the Zone-Orgs dropdown", async function () {
  await this.vcloudEntitySearchPage.selectZoneOrgs();
});

Then("the user can select the VDC dropdowns", async function () {
  await this.vcloudEntitySearchPage.selectVDC();
  await this.vcloudEntitySearchPage.selectExtraDropdown();
});
