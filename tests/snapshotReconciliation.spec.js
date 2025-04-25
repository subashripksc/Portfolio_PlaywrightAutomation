const { Given, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { SnapshotReconciliation } = require('../pages/snapshotReconciliationPage.js');
const entitySearchData = require('../fixtures/entitySearchData.json');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
  await this.launchBrowser();
  await this.newPage();
  this.snapshotReconciliationPage = new SnapshotReconciliation(this.page);
  this.loginPage = new LoginPage(this.page);
});

Given("the user navigates to Snapshot Reconciliation Page", async function () {
 
 await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
  await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForTimeout(5000);

  await this.snapshotReconciliationPage.clickSnapshotModule(); 
});

Then("the user can able to click PDF", async function () {
  await this.snapshotReconciliationPage.PDF();
});

Then("the user can able to type in Search Box", async function () {
 // await this.snapshotReconciliationPage.searchbox().click();
});

Then("the user can able to select dropdown", async function () {
 // await this.snapshotReconciliationPage.dropdown().click();
 // await this.snapshotReconciliationPage.selectdropsr().click();
});
