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
    try {
        const response = await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 60000 });
        if (response) {
            console.log('Response status:', response.status());
        } else {
            console.log('No response received');
        }
        console.log('Navigation complete');
    } catch (error) {
        console.error('Error during navigation:', error);
        throw error;
    }
});

When('the user enters valid email and password', async function () {
    console.log('Logging in with valid credentials...');
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    console.log('Login process complete.');
});

Then('the user should be redirected to the Admin site', async function () {
    await expect(this.page).toHaveURL(/dashboard/);
});