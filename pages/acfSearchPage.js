class AcfSearchPage {

    constructor(page) {
        this.page = page;
        this.acfmodule = '//*[@id="ACF"]';
        this.acfSearchmodule = '//*[@id="ACF_ACF Search"]';
        this.recoveryTestmodule = '//a[@id="Recovery Test"]';
        this.csvclick = '//*[@id="mat-button-toggle-2-button"]';
      }
  
      async clickAcfModule() {
          await this.page.locator(this.acfmodule).click();
        }
        
      async clickAcfSearchModule() {
        await this.page.locator(this.acfSearchmodule).click();
      }
      async csvButton() {
        await this.page.locator(this.csvclick).click();

        } 

}
module.exports = { AcfSearchPage };