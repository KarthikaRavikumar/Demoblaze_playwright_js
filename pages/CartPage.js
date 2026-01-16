export class CartPage {
  constructor(page) {
    this.page = page;
    this.placeorderbtn = page.locator('.btn.btn-success');
    this.firstelement = page.locator('//*[@id="tbodyid"]/tr[1]/td[4]/a');
  }

  async clickplaceOrder() {
    await this.placeorderbtn.click();
  }
    // Delete a random item from the cart table (#tbodyid > tr)
  async deletetheRandomCartItem() {
    const rows = this.page.locator('#tbodyid > tr');
    const count = await rows.count();
    if (count === 0) return; // nothing to delete
    const idx = Math.floor(Math.random() * count);
    // delete button is in the 4th td as an <a>
    const deleteBtn = rows.nth(idx).locator('td:nth-child(4) a');
    await deleteBtn.click();
    // wait for the cart row count to decrease by 1
    await this.page.waitForFunction(
      (selector, expected) => document.querySelectorAll(selector).length === expected,
      {},
      '#tbodyid > tr',
      Math.max(0, count - 1)
    );
  }
}