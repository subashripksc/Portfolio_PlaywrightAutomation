class DistributionListPage {

    constructor(page) {
        this.page = page;
        this.distributionmodule = '//*[@id="Distributions List"]';
        this.filterDrpdwn = '//*[@id="auto_Filter Name_select"]';
        this.newFilter = '//button[@id="mat-button-toggle-1-button"]';
        this.uploadFile = '//input[@id="upload-file"]';
        this.isActive = '//input[@type="checkbox"]';
        this.headerDescription = '//*[@id="mat-input-2"]';
        this.uploadFileSelector = '//input[@id="upload-file"]';
        this.saveHeader = '(//span[@class="mat-mdc-focus-indicator"])[3]';
        this.cancelHeader = '(//span[@class="mat-mdc-focus-indicator"])[4]';

      }
  
      async clickDistributionListModule() {
          await this.page.locator(this.distributionmodule).click();
        }
      async filterName() {
        await this.page.locator(this.filterDrpdwn).click();
        } 
      async title(titlename) {
        await this.page.waitForSelector(this.headerName,  { timeout: 60000 });
        await this.page.fill(this.headerName, titlename);
        } 

        async plusIcon() {
          await this.page.locator(this.newFilter).dblclick({ force: true });
          } 
        async login(email, password) {
          console.log('Waiting for email input field...');
          await this.page.waitForSelector(this.emailInput, { timeout: 60000 }); // Wait for the email input field
          console.log('Filling email input field...');
          await this.page.fill(this.emailInput, email);
      /*async uploadButton() {
        await this.page.locator(this.uploadFile).click();
        } */
    
     /* async headerBody(bodyname) {
        await this.page.locator(this.headerDescription).click();
        await this.page.fill(this.headerDescription, bodyname);
        } */

        /*async headerBody(bodyname) {
            const headerDescInput = this.page.locator(this.headerDescription);
            await headerDescInput.waitFor({ state: 'visible', timeout: 10000 });
            await headerDescInput.fill(bodyname);
        }
        /*async input(titlename, bodyname) {
            console.log('Waiting for titlename field...');
            await this.page.waitForSelector(this.headerName, { timeout: 60000 }); // Wait for the email input field
            console.log('Filling titlename field...');
            await this.page.fill(this.headerName, titlename);
    
            console.log('Waiting for headerDescription field...');
            await this.page.waitForSelector(this.headerDescription, { timeout: 60000 }); // Wait for the password input field
            console.log('Filling headerDescription field...');
            await this.page.fill(this.headerDescription, bodyname);
    
            console.log('Clicking submit button...');
            await this.page.click(this.submitButton);
        }*/
        /*async title(titlename) {
            const inputField = this.page.locator(this.headerName).click();
            console.log("Waiting for titlename field...");
            await inputField.waitFor({ state: 'visible', timeout: 80000 });
            await inputField.fill(titlename);
            console.log("Titlename entered successfully");*/
        }
        async uploadFile() {
        await this.page.locator(this.uploadFileSelector).click();
        const filePath = 'C:\Users\spiraisudi\AccessibilityTesting\tests\reports';
        await fileInput.setInputFiles(filePath);
        }

        
        
      async saveButton() {
        await this.page.locator(this.saveHeader).click();
        } 
      async cancelButton() {
        await this.page.locator(this.cancelHeader).click();
        } 

}
module.exports = { DistributionListPage };