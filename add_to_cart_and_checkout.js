const { Builder, By, until } = require('selenium-webdriver');

async function addToCartAndCheckout() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://www.saucedemo.com');

        // Login
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Attendre les produits
        await driver.wait(until.elementsLocated(By.css('.inventory_item')), 5000);

        // Ajouter 2 produits au panier
        const addButtons = await driver.findElements(By.css('.btn_inventory'));
        await addButtons[0].click();
        await addButtons[1].click();

        // Aller au panier
        await driver.findElement(By.id('shopping_cart_container')).click();

        // Checkout
        await driver.findElement(By.id('checkout')).click();

        // Remplir formulaire
        await driver.findElement(By.id('first-name')).sendKeys('Test');
        await driver.findElement(By.id('last-name')).sendKeys('User');
        await driver.findElement(By.id('postal-code')).sendKeys('75001');

        await driver.findElement(By.id('continue')).click();
        await driver.findElement(By.id('finish')).click();

        // Vérifier le message
        const completeMsg = await driver.findElement(By.css('.complete-header')).getText();
        console.log('Message final :', completeMsg);

    } finally {
        await driver.quit();
    }
}

addToCartAndCheckout();
