export class ProductPage {
  constructor(page) {
    this.page = page;

    this.product_name = page.locator('.name');
    this.product_price = page.locator('.price-container');
    this.product_description = page.locator('#more-information');
    this.products = page.locator('.card-title a');
    this.image = page.locator("img[width='400']");
    this.widthandhight = page.locator('#imgp > div > img');
    this.price = page.locator('.card-block h5');
    this.productprice = page.locator('.price-container');
    this.addtoCartbtn = page.locator('.btn.btn-success.btn-lg');
  }

  async clickrandomProduct(num) {
    await this.products.nth(num - 1).click();
  }

  getProductName() {
    return this.product_name;   // ✅ return LOCATOR
  }

  getProductPrice() {
    return this.product_price;  // ✅ return LOCATOR
  }

  getProductDescription() {
    return this.product_description; // ✅ return LOCATOR
  }
  getdwidth(){
    const width = this.widthandhight.getAttribute('width');
    console.log(width);
    return width;
  }
  getheight(){
    const height = this.widthandhight.getAttribute('height');
    console.log(height);
    return height;
  }
  async getPricelist() {
    await this.price.first().waitFor({ state: 'visible' });

    return await this.price.evaluateAll(els =>
    els.map(el =>
      Number(el.textContent.replace('$', '').trim())  
      )
    );
  }
  async getSelectedProductPrice() {

  const priceText = await this.product_price.textContent();
  // "$360 *includes tax"

  const match = priceText.match(/\d+/); // extract number safely
  return Number(match[0]);
  }
  async clickAddToCart() {
    //await this.addtoCartbtn.waitFor({ state: 'visible' });
    await this.addtoCartbtn.click();
  }
}
module.exports = { ProductPage };