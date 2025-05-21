class LicensingPage {

    constructor(page) {
        this.page = page;
        this.licensingmodule = '//*[@id = "Licensing"]';
        this.licensesmodule = '//*[@id = "Licensing_Licenses"]';
        this.vsphereLicensingmodule = '//*[@id = "Licensing_vSphere Licensing"]';
        this.modebutton = '//*[@id="mat-button-toggle-2-button"]';
        this.passwordInput = '//*[@id="edit_Privileges-password"]';
        this.login = '//*[@id="edit_Privileges-btn-login"]';
        this.cancel = '//*[@id="edit_Privileges-btn-cancel"]';
        this.pdf = '//*[@id="mat-button-toggle-1-button"]';
        this.plusIcon = '//*[@id="vsphare-btn-addnew"]';
      }
  
      async clickLicensingModule() {
          await this.page.locator(this.licensingmodule).click();
        }
      async clickLicensesModule() {
        await this.page.locator(this.licensesmodule).click();

        } 
        async clickVsphereLicensingModule() {
        await this.page.locator(this.vsphereLicensingmodule).click();

        } 
        async mode() {
        await this.page.locator(this.modebutton).click();

        } 
        async editPrivileges(licensesPassword) {
          console.log('Waiting for password input field...');
          await this.page.waitForSelector(this.passwordInput, { timeout: 60000 }); 
          console.log('Filling password input field...');
          await this.page.fill(this.passwordInput, licensesPassword);
        }
        async loginButton() {
        await this.page.locator(this.login).click();

        }
        async cancelButton() {
        await this.page.locator(this.cancel).click();

        }
        async pdfButton() {
        await this.page.locator(this.pdf).click();

        }
        async addEntry() {
        await this.page.locator(this.plusIcon).click();

        }

}
module.exports = { LicensingPage };