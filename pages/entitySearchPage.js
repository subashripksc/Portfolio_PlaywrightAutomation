class EntitySearchPage {
  constructor(page) {
    this.page = page;
    this.entitySearchmodule = '//*[@id="Entity Search"]';
    this.addMemberBtn = '//*[@id="add-client-button_entity-search"]/span[5]'; 
    this.clientNameField = "#client-name";
    this.clientEmailField = "#client-email";
    this.clientPhoneField = "#client-phone";
    this.clientCompanyField = "#client-company";
    this.clientAddressField = "#client-address";
    this.submitButton = "#submit-client";
    this.successMessage = ".success-msg"; // Update with actual selector
  }

  async navigateToEntitySearch() {
    await this.page.goto("https://admin.devmgmt.blk/admin/entity-search");
  }

  async clickEntitySearchModule() {
    await this.page.locator(this.entitySearchmodule).click();
  }
  
  async addMember() {
    console.log("Waiting for Add Member button...");
    await this.page.waitForSelector(this.addMemberBtn, { state: 'visible' });
    console.log("Clicking Add Member...");
    await this.page.click(this.addMemberBtn);
  }

  async addNewClient(clientData) {
    await this.page.fill(this.clientNameField, clientData.name);
    await this.page.fill(this.clientEmailField, clientData.email);
    await this.page.fill(this.clientPhoneField, clientData.phone);
    await this.page.fill(this.clientCompanyField, clientData.company);
    await this.page.fill(this.clientAddressField, clientData.address);
    await this.page.click(this.submitButton);
  }

  async verifyClientAdded() {
    await expect(this.page.locator(this.successMessage)).toHaveText("Client added successfully");
  }
}

module.exports = { EntitySearchPage };
