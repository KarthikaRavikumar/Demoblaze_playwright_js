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
    // Click the login button and let the test handle dialogs or DOM assertions.
    // The site may not emit a network request on login, so don't wait for a response here.
    await this.loginBtn.click();
  }
}

