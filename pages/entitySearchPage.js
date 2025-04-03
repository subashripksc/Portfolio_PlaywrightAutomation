const { expect } = require("@playwright/test");

class EntitySearchPage {
  constructor(page) {
    this.page = page;
    this.plusIcon = "//button[@id='add-client']"; // Update with actual locator
    this.clientNameField = "#client-name";
    this.clientEmailField = "#client-email";
    this.clientPhoneField = "#client-phone";
    this.clientCompanyField = "#client-company";
    this.clientAddressField = "#client-address";
    this.submitButton = "#submit-client";
    this.successMessage = ".success-msg"; // Update with actual selector
  }

  async navigateToEntitySearch() {
    await this.page.goto("https://admin.devmgmt.blk/admin/entity/");
  }

  async clickPlusIcon() {
    await this.page.click(this.plusIcon);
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
