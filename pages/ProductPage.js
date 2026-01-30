export default class ProductPage {
  constructor(page) {
    this.page = page;

    // Prefer camelCase names and stable selectors
    this.productName = page.locator('.name');
    this.productPrice = page.locator('.price-container');
    this.productDescription = page.locator('#more-information');
    this.products = page.locator('.card-title a');
    this.image = page.locator("img[width='400']");
    // image element inside product view
    this.imageElement = page.locator('#imgp > div > img');
    this.price = page.locator('.card-block h5');
    // use a clearer selector for add-to-cart (text-based, less brittle than absolute XPath)
    this.addToCartBtn = page.locator('a:has-text("Add to cart")');
  }

  async clickrandomProduct(num) {
    await this.products.nth(num - 1).click();
    // Wait for the product view to load and Add to cart button to be visible
    await this.addToCartBtn.waitFor({ state: 'visible' });
  }

  async getProductName() {
    const t = await this.productName.textContent();
    return t ? t.trim() : '';
  }

  async getProductPrice() {
    const t = await this.productPrice.textContent();
    return t ? t.trim() : '';
  }

  async getProductDescription() {
    const t = await this.productDescription.textContent();
    return t ? t.trim() : '';
  }

  async getWidth() {
    return await this.imageElement.getAttribute('width');
  }

  async getHeight() {
    return await this.imageElement.getAttribute('height');
  }

  async getPricelist() {
    await this.price.first().waitFor({ state: 'visible' });
    return await this.price.evaluateAll(els =>
      els.map(el => Number(el.textContent.replace('$', '').replace(/,/g, '').trim()))
    );
  }

  async getSelectedProductPrice() {
    const priceText = await this.productPrice.textContent();
    const match = priceText && priceText.match(/[\d,]+(?:\.\d+)?/);
    return match ? Number(match[0].replace(/,/g, '')) : NaN;
  }

  async clickAddToCart() {
    await this.addToCartBtn.click();
  }

  async addProductToCart() {
    // Try to wait for a network response if the app emits one when adding to cart.
    // Use a short timeout so we don't block if the site doesn't make a request.
      // Try to click Add to cart and wait for the confirmation dialog (if any).
      // Use Promise.all so we start waiting for the dialog before clicking.
      await Promise.all([
        this.page.waitForEvent('dialog', { timeout: 3000 }).then(async dialog => {
          await dialog.accept();
        }).catch(() => null),
        this.clickAddToCart(),
      ]);

      // small pause to let the site update the cart state
      await this.page.waitForTimeout(500);
  }
}