import { Given, When, Then, Before } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { EntitySearchPage } from "../pages/entitySearchPage";
import { clientDetails } from "../fixtures/entitySearchData.json";

Before(async function () {
    await this.launchBrowser(); // Ensure browser is launched before creating a page
    await this.newPage();
    this.entitySearchPage = new EntitySearchPage(this.page);
});


Given("the user navigates to the Entity Search module", async function () {
    console.log('Navigating to:', loginData.entitySearchurl);
    
});

When("they click the plus icon", async function () {
    await this.entitySearchPage.clickPlusIcon();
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
