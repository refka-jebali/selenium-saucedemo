const { Builder, By, until } = require('selenium-webdriver');

async function sortProducts() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://www.saucedemo.com');

        // Login
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        // Attendre les produits
        await driver.wait(until.elementsLocated(By.css('.inventory_item')), 5000);

        // Appliquer le tri "Price (low to high)"
        const sortSelect = await driver.findElement(By.css('.product_sort_container'));
        await sortSelect.sendKeys('lohi'); // valeur pour "Price (low to high)"

        // Attendre que le tri s'applique
        await driver.sleep(1000);

        // Récupérer les 3 produits les moins chers
        const items = await driver.findElements(By.css('.inventory_item'));
        console.log('3 produits les moins chers :');
        for (let i = 0; i < 3; i++) {
            const name = await items[i].findElement(By.css('.inventory_item_name')).getText();
            const price = await items[i].findElement(By.css('.inventory_item_price')).getText();
            console.log(`${i + 1}. ${name} - ${price}`);
        }

    } finally {
        await driver.quit();
    }
}

sortProducts();
