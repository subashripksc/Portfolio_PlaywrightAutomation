class SnapshotReconciliation {
    constructor(page) {
      this.page = page;
      this.snapShotmodule = '//*[@id="Snapshot Reconciliation"]';
      this.pdfButton = '//button[@id="mat-button-toggle-1-button"]';
      this.searchBox = '#mat-input-0';
      this.dropdown = '#mat-select-value-1';
      this.selectDropSR ='#mat-option-1 > .mdc-list-item__primary-text';
    }
  
    async clickSnapshotModule() {
        await this.page.locator(this.snapShotmodule).click();
      }
    async PDF() {
      await this.page.click(this.pdfButton);
    }
  
    async enterSearchText(text) {
      await this.page.searchBox.fill(text);
    }
  
    async openDropdown() {
      await this.page.dropdown.click();
    }
  
    async selectSR() {
      await this.page.selectDropSR.click();
    }
  }
  
  module.exports = { SnapshotReconciliation };
  