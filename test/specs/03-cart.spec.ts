// 3. uzdevums: pievieno preci grozam un pārbaudi, ka grozā ir 1 prece.
//
// Soļi:
//   1. Ielogojies (tāpat kā 1. uzdevumā)
//   2. Nospied "Add to cart" pogu pie "Sauce Labs Backpack"
//   3. Pārbaudi, ka groza ikonā (augšā labajā stūrī) redzams skaitlis 1
//
// Padoms: pogas selektors  [data-test="add-to-cart-sauce-labs-backpack"]
// Padoms: groza skaitlis   [data-test="shopping-cart-badge"]

describe('Iepirkumu grozs', () => {
    it('pēc pievienošanas grozā ir 1 prece', async () => {
        // Tavs kods šeit
        await browser.url('https://www.saucedemo.com');
        await $('#user-name').setValue('standard_user');
        await $('#password').setValue('secret_sauce');
        await $('#login-button').click();

        const BackpackAddToCartButton = await $('[data-test="add-to-cart-sauce-labs-backpack"]');
        await BackpackAddToCartButton.click();

        const ShoppingCartBadge = await $('[data-test="shopping-cart-badge"]');
        await ShoppingCartBadge.waitForDisplayed({ timeout: 5000, timeoutMsg: 'Groza ikona netika atrasta' });
        await expect(ShoppingCartBadge).toHaveText('1');

        // Izdzēs šo rindu, kad tests ir uzrakstīts:
        //throw new Error('Uzdevums vēl nav izpildīts')
    })
})
