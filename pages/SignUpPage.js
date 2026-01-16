import { HomePage } from "./Homepage";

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

    await Promise.all([
      this.page.waitForResponse(/.*signup.*/),
      this.signUpBtn.click()
    ]);
  }
}