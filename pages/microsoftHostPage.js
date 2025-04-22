class MicrosoftHostPage {
    constructor(page) {
      this.page = page;
      this.microsoftmodule = '//a[@id="Microsoft Host Capacity"]';
      this.zonesDropdown = '//*[@id="auto_Zones_select"]';
      this.selectZoneOption = '#mat-option-11 > .mdc-list-item__primary-text';
      this.vcenterDropdown = '//*[@id="auto_VCenter_select"]';
      this.selectVcenterOption = '#mat-option-13 > .mdc-list-item__primary-text';
      this.clusterDropdown = '//*[@id="auto_Cluster_select"]';
      this.selectClusterOption = '#mat-option-15 > .mdc-list-item__primary-text';
      this.dropdown = '#mat-select-value-7';
      this.selectDrpdwnOption = '#mat-option-17 > .mdc-list-item__primary-text';
    }

    async clickMicrosoftHostModule() {
        await this.page.locator(this.microsoftmodule).click();
      }
  
    async selectZone() {
      await this.page.locator(this.zonesDropdown).click();
      //await this.page.locator(this.selectZoneOption).click();
    }
  
    async selectVcenter() {
      await this.page.locator(this.vcenterDropdown).dblclick();
      //await this.page.locator(this.selectVcenterOption).click();
    }
  
    async selectCluster() {
      await this.page.locator(this.clusterDropdown).dblclick();
      //await this.page.locator(this.selectClusterOption).click();
    }
  
    async selectDropdown() {
      await this.page.locator(this.dropdown).click();
      await this.page.locator(this.selectDrpdwnOption).click();
    }
  }
  
  module.exports = { MicrosoftHostPage };
  