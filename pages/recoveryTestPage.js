class RecoveryTestPage {

    constructor(page) {
        this.page = page;
        this.recoveryTestmodule = '//a[@id="Recovery Test"]';
        this.csvclick = '//*[@id="mat-button-toggle-2-button"]';
      }
  
      async clickRecoveryTestModule() {
          await this.page.locator(this.recoveryTestmodule).click();
        }
      async csvButton() {
        await this.page.locator(this.csvclick).click();

        } 

}
module.exports = { RecoveryTestPage };