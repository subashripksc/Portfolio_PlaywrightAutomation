class InvoicePage {

    constructor(page) {
        this.page = page;
        this.invoicemanagementmodule = '//*[@id="Invoice Management"]';
        this.invoicemodule = '//*[@id="Invoice Management_Invoices"]';
        this.costanalysismodule = '//*[@id="Invoice Management_Cost Analysis"]';
        this.productadoptionmodule = '//*[@id="Invoice Management_Product Adoption"]';
        this.contractoverviewmodule = '//*[@id="Invoice Management_Contract Overview"]';
        this.csvButton = '//*[@id="mat-button-toggle-2-button"]';
        this.type = '//*[@id="mat-select-value-11"]';
        this.exportButton = '//*[@id="invoice-exportcsv"]'; 
        
       
      }
  
       async clickInvoiceManagementModule() {
          await this.page.locator(this.invoicemanagementmodule).click();
        }
        async clickInvoicesModule() {
        await this.page.locator(this.invoicemodule).click();

        } 
        async clickCostAnalysisModule() {
        await this.page.locator(this.costanalysismodule).click();

        } 
        async clickProductAdoptionModule() {
        await this.page.locator(this.productadoptionmodule).click();

        } 
        async clickContractOverviewModule() {
        await this.page.locator(this.contractoverviewmodule).click();

        }
        async csv() {
        await this.page.locator(this.csvButton).click();

        } 
        async type() {
        await this.page.locator(this.type).click();

        }  
        async export() {
        await this.page.locator(this.exportButton).click();

        } 
       
       
        
       
       
}
module.exports = { InvoicePage };