class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = '//input[@id="input28"]';
        this.passwordInput = '//input[@id="input36"]';
        this.submitButton = '//input[@type="submit"]';
    }

    async login(email, password) {
        console.log('Waiting for email input field...');
        await this.page.waitForSelector(this.emailInput, { timeout: 60000 }); // Wait for the email input field
        console.log('Filling email input field...');
        await this.page.fill(this.emailInput, email);

        console.log('Waiting for password input field...');
        await this.page.waitForSelector(this.passwordInput, { timeout: 60000 }); // Wait for the password input field
        console.log('Filling password input field...');
        await this.page.fill(this.passwordInput, password);

        console.log('Clicking submit button...');
        await this.page.click(this.submitButton);
    }
}

module.exports = { LoginPage };