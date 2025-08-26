const { Builder, By, until } = require('selenium-webdriver');

async function loginAndListProducts() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://www.saucedemo.com');

        // Login
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Attendre que les produits apparaissent
        await driver.wait(until.elementsLocated(By.css('.inventory_item_name')), 5000);

        // Lister les noms des produits
        const products = await driver.findElements(By.css('.inventory_item_name'));
        console.log('Liste des produits :');
        for (let product of products) {
            const name = await product.getText();
            console.log(name);
        }

    } finally {
        await driver.quit();
    }
}

loginAndListProducts();
