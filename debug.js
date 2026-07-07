import { remote } from 'webdriverio';

(async () => {
    const browser = await remote({
        logLevel: 'error',
        capabilities: {
            browserName: 'chrome',
            'goog:chromeOptions': {
                args: ['--headless', '--disable-gpu']
            }
        }
    });

    try {
        await browser.url('https://www.saucedemo.com/');
        await browser.$('#user-name').setValue('standard_user');
        await browser.$('#password').setValue('secret_sauce');
        await browser.$('#login-button').click();
        
        await browser.$('.shopping_cart_link').click();
        
        await browser.pause(2000);
        
        const html = await browser.$('.cart_list').getHTML();
        console.log("CART LIST HTML:", html);
        
        const checkout = await browser.$('#checkout').isExisting();
        console.log("CHECKOUT ID EXISTS?", checkout);
        
        const checkoutBtn = await browser.$('.checkout_button').isExisting();
        console.log("CHECKOUT CLASS EXISTS?", checkoutBtn);
        
        const checkoutDataTest = await browser.$('[data-test="checkout"]').isExisting();
        console.log("CHECKOUT DATA-TEST EXISTS?", checkoutDataTest);

        const wrapper = await browser.$('.cart_footer').isExisting() ? await browser.$('.cart_footer').getHTML() : "NO FOOTER";
        console.log("CART FOOTER:", wrapper);
    } catch (e) {
        console.error(e);
    } finally {
        await browser.deleteSession();
    }
})();
