class VCloudEntitySearchPage {
  constructor(page) {
    this.page = page;
    this.vCloudmodule = '//*[@id="vCloud Entity Search"]';
    this.clientDropdown = '#mat-select-value-3 > .mat-mdc-select-placeholder';
    this.selectClientOption = '#mat-option-14 > .mdc-list-item__primary-text';
    this.zoneOrgsDropdown = '#mat-select-value-5 > .mat-mdc-select-placeholder';
    this.selectZoneOption = '#mat-option-179 > .mdc-list-item__primary-text';
    this.vdcDropdown = '#mat-select-value-7 > .mat-mdc-select-placeholder';
    this.selectVDCOption = '#mat-option-200 > .mdc-list-item__primary-text';
    this.extraDropdown = '#mat-select-value-9';
    this.selectExtraOption = '#mat-option-9 > .mdc-list-item__primary-text';
  }

  async navigateToVCloudEntitySearch() {
    await this.page.goto("https://admin.devmgmt.blk/admin/entity/search/vCloud");
    await this.page.waitForLoadState('networkidle');
   
  }
  async clickVCloudModule() {
    await this.page.locator(this.vCloudmodule).click();
  }

  async selectClient() {
    await this.page.locator(this.clientDropdown).click();
    await this.page.locator(this.selectClientOption).waitFor({ state: 'visible' });
    await this.page.locator(this.selectClientOption).click();
  }

  async selectZoneOrgs() {
    await this.page.locator(this.zoneOrgsDropdown).click();
    await this.page.locator(this.selectZoneOption).waitFor({ state: 'visible' });
    await this.page.locator(this.selectZoneOption).click();
  }

  async selectVDC() {
    await this.page.locator(this.vdcDropdown).click();
    await this.page.locator(this.selectVDCOption).waitFor({ state: 'visible' });
    await this.page.locator(this.selectVDCOption).click();
  }

  async selectExtraDropdown() {
    await this.page.locator(this.extraDropdown).click();
    await this.page.locator(this.selectExtraOption).waitFor({ state: 'visible' });
    await this.page.locator(this.selectExtraOption).click();
  }
}

module.exports = { VCloudEntitySearchPage };
