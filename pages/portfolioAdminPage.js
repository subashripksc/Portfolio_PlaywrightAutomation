class PortfolioAdminPage {
  
    constructor(page) {
        this.page = page;
        this.portfolioAdministratormodule = '//*[@id="Portfolio Administrators"]';
        this.plusIcon = '(//*[@class="mat-mdc-button-touch-target"])[2]';
        this.firstNameInput = '//*[@id="Administrator-firstName"]';
        this.lastNameInput = '//*[@id="Administrator-lastName"]';
        this.emailInput = '//*[@id="Administrator-email"]';
        this.browse = '//*[@id="fileUpload"]';
        this.rtmButton = '//button[@id="Administrator-RTM-button"]';
        this.activeRadioButton = '//button[@id="Administrator-status-button"]';
        this.addAdmin = '//button[@id="Administrator-btn-submit"]';
        this.cancelAdmin = '//button[@id="Administrator-btn-cancel"]';

      }
  
      async clickPortfolioAdminModule() {
          await this.page.locator(this.portfolioAdministratormodule).click();
        }
      async addnewAdmin() {
        await this.page.locator(this.plusIcon).click();
        } 
      
        async login(email, firstName, lastName) {
          console.log('Waiting for email input field...');
          await this.page.waitForSelector(this.emailInput, { timeout: 60000 }); 
          console.log('Filling email input field...');
          await this.page.fill(this.emailInput, email);
  
          console.log('Waiting for firstName input field...');
          await this.page.waitForSelector(this.firstNameInput, { timeout: 60000 }); 
          console.log('Filling password input field...');
          await this.page.fill(this.firstNameInput, firstName);
  

          console.log('Waiting for lastName input field...');
          await this.page.waitForSelector(this.lastNameInput, { timeout: 60000 }); 
          console.log('Filling password input field...');
          await this.page.fill(this.lastNameInput, lastName);

      }
      
      /*async pictureUpload() {
          const filePath = path.resolve('C:\Users\spiraisudi\Pictures\File.png');
          console.log('Uploading file:', filePath);
          await this.page.setInputFiles(this.browse, filePath);
          console.log('File uploaded successfully');
          
        } */

        async pictureUpload() {
          const path = require('path');
          const fs = require('fs');
      
          // ✅ Correct path string
          const filePath = path.resolve('C:/Users/spiraisudi/Pictures/File', 'Photo.png');
      
          console.log('Resolved file path:', filePath);
      
          if (!fs.existsSync(filePath)) {
              throw new Error(`❌ File not found at: ${filePath}`);
          }
         // await this.page.locator(this.browse).click();
         await this.page.setInputFiles(this.browse, filePath);
          //await this.page.setInputFiles(filePath);
          console.log('✅ File uploaded successfully');
      }
      async recoveryButton() {
        await this.page.locator(this.rtmButton).click();
        } 
      async activeButton() {
        await this.page.locator(this.activeRadioButton).click();
          } 
        
      async addButton() {
        await this.page.locator(this.addAdmin).click();
        } 
      async cancelButton() {
        await this.page.locator(this.cancelAdmin).click();
        } 

}
module.exports = { PortfolioAdminPage };