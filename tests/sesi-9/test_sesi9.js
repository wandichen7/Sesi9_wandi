const { Builder, By, until, select } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Saucedemo.com Test Login and Sorting', function () {
    let driver;

// before(async function () {
//     driver = await new Builder().forBrowser('chrome').build();
// });

// after(async function () {
//     await driver.quit();
// });

    it('Visit SauceDemo dan login', async function () {
        options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();

        await driver.get('https://www.saucedemo.com');

        let inputUsername = await driver.findElement(By.css('[data-test="username"]'))
        let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'))
        let buttonLogin = await driver.findElement(By.className('submit-button btn_action'))
        await inputUsername.sendKeys('standard_user')
        await inputPassword.sendKeys('secret_sauce')
        await buttonLogin.click()

        let textProduct = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/span'))
        let producttext = await textProduct.getText()
        assert.strictEqual(producttext, 'Products')

        await driver.sleep(1700)

        
    });

    it('Test sorting', async function () {
        // dropdown search
        let dropdownSort = await driver.findElement(By.xpath('//select[@data-test="product-sort-container"]'))
        await dropdownSort.click()
        //select option ke 2 yaitu Name Z - A
        let option = await driver.findElement(By.xpath('//select[@data-test="product-sort-container"]/option[2]'));
        await option.click();

        let optiontext = await driver.findElement(By.xpath('//span[@data-test="active-option"]'))
        let textoption = await optiontext.getText()
        assert.strictEqual(textoption, 'Name (Z to A)')

        await driver.quit();
    })
});
