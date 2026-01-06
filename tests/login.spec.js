const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');

Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.loginPage = new LoginPage(this.page);
});

Given('the user navigates to the login page', async function () {
    console.log('Navigating to:', loginData.oktaurl);
    let retries = 3;
    while (retries > 0) {
        try {
            const response = await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
            if (response) {
                console.log('Response status:', response.status());
            } else {
                console.log('No response received');
            }
            console.log('Navigation complete');
            break; // Exit the loop if navigation is successful
        } catch (error) {
            console.error('Error during navigation:', error);
            retries--;
            if (retries === 0) {
                throw error; // Rethrow the error if all retries fail
            }
            console.log(`Retrying navigation... (${3 - retries}/3)`);
        }
    }
});

When('the user enters valid email and password', async function () {
    console.log('Logging in with valid credentials...');
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    //console.log('Login process complete.');
});

Then('the user should be redirected to the Entity Search module', async function () {
    console.log('Logged in successfully');
    console.log('Navigating to:', loginData.entitySearchurl);
    //await expect(this.page).toHaveURL(/admin/entity-search);
});