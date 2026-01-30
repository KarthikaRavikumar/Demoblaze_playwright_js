import { HomePage } from "./Homepage.js";

export class SignUpPage extends HomePage {
  constructor(page) {
    super(page);       
    this.page = page;

    this.username = page.locator('#sign-username');
    this.password = page.locator('#sign-password');
    this.signUpBtn = page.locator("button[onclick='register()']");
  }

  async signup(email, password) {
    await this.sighnuplink.waitFor({ state: 'visible' });
    await this.sighnuplink.click();

    await this.username.fill(email);
    await this.password.fill(password);

    // Click sign up and accept any dialog that appears. Some environments show an alert
    // instead of a network response, so wait for dialog in parallel with the click.
    await Promise.all([
      this.page.waitForEvent('dialog', { timeout: 3000 }).then(async dialog => {
        try { await dialog.accept(); } catch (e) { /* ignore */ }
      }).catch(() => null),
      this.signUpBtn.click(),
    ]);

    // small pause to allow UI to update
    await this.page.waitForTimeout(300);
  }
}