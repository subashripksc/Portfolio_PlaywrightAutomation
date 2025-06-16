const { Given, When, Then, Before } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { HeadsupPage } = require('../pages/headsupPage.js');
const { LoginPage } = require('../pages/loginPage.js');
const loginData = require('../fixtures/loginData.json');
const headsupData = require('../fixtures/headsupData.json');
 
Before(async function () {
    await this.launchBrowser();
    await this.newPage();
    this.headsupPage = new HeadsupPage(this.page);
    this.loginPage = new LoginPage(this.page);
});
 
 
Given('I am logged in to the application', async function () {
    await this.page.goto(loginData.oktaurl, { waitUntil: 'load', timeout: 80000 });
    await this.loginPage.login(loginData.validCredentials.email, loginData.validCredentials.password);
    await this.page.waitForLoadState('networkidle');
});
 
When('Navigate to Heads up Page', async function () {
   await this.page.waitForTimeout(30000);
   await this.headsupPage.clickHeadsupModule();
 
});
 
Then('Navigate to Alerts Page', async function () {
  await this.page.waitForTimeout(8000);
  await this.headsupPage.clickAlertsModule();
  
 
});

Then('Verify Alerts Page Functionality', async function () {  
  await this.page.waitForTimeout(8000);
  await this.headsupPage.exportCSV();
  await this.headsupPage.clickStatusButton();
  await this.headsupPage.active();
  });

  Then('Verify Feedback Page Functionality', async function () {  
 await this.page.waitForTimeout(8000);
  await this.headsupPage.clickFeedbackModule();
  await this.page.waitForTimeout(8000);
  await this.headsupPage.exportCSVButton();
  await this.headsupPage.printButton();
  
  });

  Then('Verify Maintenance Windows Page Functionality', async function () {  
  await this.page.waitForTimeout(8000);
  await this.headsupPage.clickMaintenanceWindowModule();
  await this.page.waitForTimeout(8000);
  await this.headsupPage.plusIcon();
  await this.headsupPage.titleField(headsupData.validCredentials.title);
  await this.page.waitForTimeout(8000);
  await this.headsupPage.startDate(); 
  await this.headsupPage.endDate(); 
  await this.headsupPage.impactedZone(); 
  await this.headsupPage.impactedClient(); 
  await this.headsupPage.category(); 
  await this.headsupPage.saveButton();  
  await this.headsupPage.cancelButton(); 

  });

  Then('Verify Rule Category Controls Page Functionality', async function () {  
  await this.page.waitForTimeout(8000);
  await this.headsupPage.clickRuleCategoryModule();
  await this.page.waitForTimeout(8000);
  });

  Then('Verify Rules Page Functionality', async function () {  
  await this.headsupPage.clickRulesModule();
  await this.page.waitForTimeout(8000);
  await this.headsupPage.addEntry();
  await this.page.waitForTimeout(8000);
  await this.headsupPage.clientDropdown(); 
  await this.page.waitForTimeout(8000);
  await this.headsupPage.categoryDropdown(); 
   await this.page.waitForTimeout(8000);
  await this.headsupPage.ssoSubscriber(); 
  await this.headsupPage.save();  
  await this.headsupPage.cancel(); 
  });