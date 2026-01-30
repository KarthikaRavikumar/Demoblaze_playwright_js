export class OrderModelPage {
    constructor(page) {
        this.page = page;
        
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.creditCardInput = page.locator('#card');
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');
        this.purchaseBtn = page.locator("button[onclick='purchaseOrder()']");
        this.closeBtn = page.locator("div[id='orderModal']div[class='modal-footer']button:nth-child(1)");
        this.ordermodel = page.locator('#orderModal');
    }
    async fillOrderForm(randomString , randomNumber,getrandomMonth,getRandomYear) {
        await this.nameInput.fill(randomString);
        await this.countryInput.fill(randomString);
        await this.cityInput.fill(randomString);
        await this.creditCardInput.fill(randomNumber);
        await this.monthInput.fill(getrandomMonth);
        await this.yearInput.fill(getRandomYear);
    }
    async submitOrder() {
        await this.purchaseBtn.click();
    }
}