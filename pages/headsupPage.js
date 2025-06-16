class HeadsupPage {

    constructor(page) {
        this.page = page;
        this.headsupmodule = '//*[@id="Heads up"]';
        this.alertsmodule = '//*[@id="Heads up_Alerts"]';
        this.csvbutton = '//*[@id="headsup-btn-export-csv-button"]';
        this.statusbutton = '//*[@id="headsup-btn-status-button"]';
        this.activebutton = '//*[@id="headsup-btn-active"]';
        this.feedbackModule = '//*[@id="Heads up_Feedback"]';
        this.exportButton = '//*[@id="feedback-exportcsv"]';
        this.print = '//*[@id="feedback--print"]';  
        this.maintenanceWindow = '//*[@id="Heads up_Maintenance Windows"]';
        this.plusButton = '//*[@id="mwin-btn-edit"]';  
        this.titleInput = '//*[@id="maintenance-title"]';
        this.startDatePicker = '//*[@id="maintenance-start"]';
        this.endDatePicker = '//*[@id="maintenance-end-date"]';
        this.impactedZoneDrpdwn = '//*[@id="maintenance-zone"]';
        this.impactedClientDrpdwn = '//*[@id="mat-select-value-9"]';  
        this.categoryDrpdwn = '//*[@id="maintenance-category"]'; 
        this.save = '//*[@id="maintenance-btn-save"]';   
        this.cancel = '//*[@id="maintenance-btn-can"]';
        this.rulescategorymodule = '//*[@id="Heads up_Rule Category Controls"]';
        this.rulesmodule = '//*[@id="Heads up_Rules"]'; 
        this.plus = '//*[@id="mat-button-toggle-4-button"]';   
        this.client = '//*[@id="rule-client-select"]'; 
        this.categoryoption = '//*[@id="rule-category-select"]';
        this.ssofield = '//*[@id="rule-ssoEmails-input"]';
        this.savebtn = '//*[@id="rule-save-btn"]';  
        this.cancelRule = '//*[@id="rule-cancel-btn"]';  
      }
  
      async clickHeadsupModule() {
          await this.page.locator(this.headsupmodule).click();
        }
      async clickAlertsModule() {
        await this.page.locator(this.alertsmodule).click();

        } 
        async exportCSV() {
        await this.page.locator(this.csvbutton).click();

        } 
        async clickStatusButton() {
        await this.page.locator(this.statusbutton).click();

        } 
       
        async active() {
        await this.page.locator(this.activebutton).click();

        }
        async exportCSVButton() {
        await this.page.locator(this.exportButton).click();

        }
        async printButton() {
        await this.page.locator(this.print).click();

        }
        async clickFeedbackModule() {
        await this.page.locator(this.feedbackModule).click();

        }
        async clickMaintenanceWindowModule() {
          await this.page.locator(this.maintenanceWindow).click();
        }
        async plusIcon() {
         await this.page.locator(this.plusButton).click();
        }
        async titleField(title) {
           console.log('Waiting for title input field...');
          await this.page.waitForSelector(this.titleInput, { timeout: 60000 }); 
          await this.page.fill(this.titleInput, title);
        }
        async startDate() {
          console.log('Start date selection..');
          await this.page.locator(this.startDatePicker).click();
        } 
        async endDate() {
          console.log('Start date selection..');
          await this.page.locator(this.endDatePicker).click();
        } 
        async impactedZone() {
          await this.page.locator(this.impactedZoneDrpdwn).click();
        }
        async impactedClient() {
          await this.page.locator(this.impactedClientDrpdwn).click();
        }
        async category() {
          await this.page.locator(this.categoryDrpdwn).click();
        }
         async saveButton() {
          await this.page.locator(this.save).click();
        }
         async cancelButton() {
          await this.page.locator(this.cancel).click();
          }
          async clickRuleCategoryModule() {
          await this.page.locator(this.rulescategorymodule).click();
        }
        async clickRulesModule() {
          await this.page.locator(this.rulesmodule).click();
        }
         async addEntry() {
          await this.page.locator(this.plus).click();
        }
         async clientDropdown() {
          await this.page.locator(this.client).click();
        }
        async categoryDropdown() {
          await this.page.locator(this.categoryoption).click();
        }
         async ssoSubscriber() {
          await this.page.locator(this.ssofield).click();
        }
          async save() {
          await this.page.locator(this.savebtn).click();
        }
         async cancel() {
          await this.page.locator(this.cancelRule).click();
        }
}
module.exports = { HeadsupPage };