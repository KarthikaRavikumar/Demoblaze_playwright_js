
export class HomePage {
  constructor(page) {
    this.page = page;

    this.logoutLink = page.locator('#logout2');
    this.loginlink = page.locator('#login2');
    this.cartLink = page.locator('#cartur');
    this.contactlink = page.locator('a[data-target="#exampleModal"]');
    this.aboutuslink = page.locator('a[data-target="#videoModal"]');
    this.homelink = page.locator("li[class='nav-item active'] a[class='nav-link']");
    this.sighnuplink = page.locator('#signin2');
    this.laptops = page.locator("//div[@id='contcont']//a[3]");
    this.Phones = page.locator("//div[@id='contcont']//a[2]");
    this.Monitor = page.locator("//div[@id='contcont']//a[4]");
    this.titles = page.locator('.card-title');
    this.nextbtn = page.locator('#next2');
  }
  async logout(){
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
  }
  async navigateToCart(){
    await this.cartLink.waitFor({ state: 'visible' });
    await this.cartLink.click();
    // Wait for cart table body to be attached to the DOM so callers can assert on rows.
    // Some browsers/apps render an empty tbody that is hidden; waiting for 'attached'
    // avoids spurious visibility timeouts while still ensuring the cart container exists.
    await this.page.locator('#tbodyid').waitFor({ state: 'attached', timeout: 10000 });
  }
  async clickPhones(){
    await this.Phones.waitFor({ state: 'visible' });
    await this.Phones.click();
  }
  async clickLaptops(){
    await this.laptops.waitFor({ state: 'visible' });
    await this.laptops.click();
  }
  async clickMonitor(){
    await this.Monitor.waitFor({ state: 'visible' });
    await this.Monitor.click();
  }
  async gettheTitleforlaptops(){
    const title = await this.page.locator('.card-title').allTextContents();
    console.log(title);
    return title;
  }
  async gettheTitleforPhones(){
    const title = await this.titles.allTextContents();
    console.log(title);
    return title;
  }
  async gettheTitleforMonitor(){
    const title = await this.titles.allTextContents();
    console.log(title);
    return title;
  }
  async clickNext (){
    await this.nextbtn.waitFor({ state: 'visible' });
    await this.nextbtn.click();
  }
  async gettheTitleforNextpage(){
    const title = await this.titles.allTextContents();
    console.log(title);
    return title;
  } 
}  
