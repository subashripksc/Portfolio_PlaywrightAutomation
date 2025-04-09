const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

class CustomWorld {
    constructor() {
        this.browser = null;
        this.context = null;
        this.page = null;
    }

    async launchBrowser() {
        if (!this.browser) {
            this.browser = await chromium.launch({ headless: false });
            this.context = await this.browser.newContext({ ignoreHTTPSErrors: true }); // Ignore SSL errors
        }
    }

    async newPage() {
        await this.launchBrowser();
        if (!this.context) {
            throw new Error("Browser context is not initialized!");
        }
        this.page = await this.context.newPage();
        return this.page;
    }

    async closeBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }
}

setWorldConstructor(CustomWorld);