const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { EntitySearchPage } = require('../pages/entitySearchPage.js');
const entitySearchData = require('../fixtures/entitySearchData.json');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');



Before(async function () {
    await this.launchBrowser(); // Ensure browser is launched before creating a page
    await this.newPage();
    this.entitySearchPage = new EntitySearchPage(this.page);
    this.loginPage = new LoginPage(this.page);
});


Given("the user navigates to the Entity Search module", async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
        await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
        await this.page.waitForLoadState('networkidle');
        await this.entitySearchPage.clickEntitySearchModule();
    //console.log('Navigating to:', entitySearchData.entitySearchurl);
    //await this.page.goto(entitySearchData.entitySearchurl);
});


When("they click the plus icon", async function () {
    await this.entitySearchPage.addMember();
  });

Then("they should be navigated to the Add Client page", async function () {
    await expect(this.page).toHaveURL(/.*add-client/);
});

When("they enter the client details", async function () {
    await this.entitySearchPage.addNewClient(clientDetails);
});

When("submit the form", async function () {
    await this.page.click("#submit-client");
});

Then("the new client should be added successfully", async function () {
    await this.entitySearchPage.verifyClientAdded();
});
