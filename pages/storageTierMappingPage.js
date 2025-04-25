class StorageTierMappingPage {

    constructor(page) {
        this.page = page;
        this.storageTiermodule = '//*[@id="Storage Tier Mapping"]';
        this.plusIcon = '//*[@id="mat-button-toggle-2"]';
        this.storageDrpdwn = '//*[@id="storage-tier-tier"]';
        this.skuDrpdwn = '//*[@id="storage-tier-tier"]';
        this.saveMapping = '//*[@id="storage-tier-save"]';
        this.cancelMapping = '//*[@id="storage-tier-cancel"]';
        this.pdfButton = '//*[@id="mat-button-toggle-1-button"]';
      }
  
      async clickStorageTierModule() {
          await this.page.locator(this.storageTiermodule).click();
        }
      async addMapping() {
        await this.page.locator(this.plusIcon).click();

        } 
      async storageTie() {
        await this.page.locator(this.storageDrpdwn).click();
  
        } 
        async skuGroup() {
          await this.page.locator(this.skuDrpdwn).click();
    
          } 

      async saveButton() {
        await this.page.locator(this.saveMapping).click();
        } 
      async cancelButton() {
        await this.page.locator(this.cancelMapping).click();
            } 
      async pdf(){
        await this.page.locator(this.pdfButton).click();
        }
      }

module.exports = { StorageTierMappingPage };
