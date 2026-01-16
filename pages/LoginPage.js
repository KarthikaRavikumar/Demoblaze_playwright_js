import { HomePage } from './Homepage.js';

export class LoginPage {
  constructor(page) {
    
    this.page = page;
    this.username = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
    this.loginBtn = page.locator("button[onclick='logIn()']");
    this.homePage = new HomePage(page);
  }

  async login(email, password) {
    await this.homePage.loginlink.waitFor({ state: 'visible' });  
    await this.homePage.loginlink.click();                        

    await this.username.fill(email);
    await this.password.fill(password);

    await Promise.all([
      this.page.waitForResponse(/.*login.*/),
      this.loginBtn.click()
    ]);
  }
}

