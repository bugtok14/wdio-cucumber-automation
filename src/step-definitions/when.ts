import { When } from '@cucumber/cucumber';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import RestfulBookerService from '../utilities/services/restfulBooker.js';
import { sharedState } from '../support/sharedState.js';
import { resolveLocator } from '../support/utils/locatorResolver';

const dirname = url.fileURLToPath(new URL('.', import.meta.url));
const payloadPath = path.resolve(dirname, '../utilities/services/templates/restful_booker_payload.json');
const { updatePayload } = JSON.parse(fs.readFileSync(payloadPath, 'utf-8'));

When(
    /^I login with username "([^"]+)" and password "([^"]+)"$/,
    async (username, password) => {
        // Resolve locators from your map
        const usernameInput = await $(resolveLocator('login.screen.container.textbox.username'));
        const passwordInput = await $(resolveLocator('login.screen.container.textbox.password'));
        const loginButton = await $(resolveLocator('login.screen.container.button.sign_in_button'));

        // Perform actions
        await usernameInput.setValue(username);
        await passwordInput.setValue(password);
        await loginButton.click();
    }
);

When(
    /^I (click|doubleclick) on the (link|button|element) "([^"]+)"$/,
    async (action: string, _elementType: string, locatorPath: string) => {
        const locator = resolveLocator(locatorPath);
        const elem = await $(locator);

        if (action === 'doubleclick') {
            await elem.doubleClick();
        } else {
            await elem.click();
        }
    }
);

When(
    /^I (add|set) "([^"]+)" to the inputfield "([^"]+)"$/,
    async (action: string, value: string, locatorPath: string) => {
        const locator = resolveLocator(locatorPath);
        const elem = await $(locator);

        if (action === 'set') {
            await elem.setValue(value); // clears before typing
        } else {
            await elem.addValue(value); // appends to existing value
        }
    }
);

When(/^I clear the inputfield "([^"]+)"$/, async (locatorPath: string) => {
    const locator = resolveLocator(locatorPath);
    const elem = await $(locator);
    await elem.clearValue();
});

When(
    /^I wait element "([^"]+)" within "([^"]+)" seconds$/,
    async (locatorPath: string, sec: string) => {
        const milliseconds = parseInt(sec, 10) * 1000;

        await browser.waitUntil(
            async () => {
                const locator = resolveLocator(locatorPath);
                const elem = await $(locator);
                return elem.isDisplayed();
            },
            {
                timeout: milliseconds,
                timeoutMsg: `Element (${locatorPath}) was not displayed after ${sec} seconds`,
            }
        );
    }
);

When(/^I send a "POST" request to create a booking$/, async () => {
    sharedState.apiResponse = await RestfulBookerService.createBooking(sharedState.requestPayload);
    sharedState.bookingId = sharedState.apiResponse.data.bookingid;
});

When(/^I send a "(GET|DELETE)" request for that booking ID$/, async (method: string) => {
    if (method === 'GET') {
        sharedState.apiResponse = await RestfulBookerService.getBooking(sharedState.bookingId);
    } else if (method === 'DELETE') {
        sharedState.apiResponse = await RestfulBookerService.deleteBooking(sharedState.bookingId, sharedState.authToken);
    }
});

When(/^I send a "PUT" request to update the booking dates$/, async () => {
    sharedState.apiResponse = await RestfulBookerService.updateBooking(sharedState.bookingId, sharedState.authToken, updatePayload);
});

When(/^I send a "DELETE" request for that booking ID without a token$/, async () => {
    sharedState.apiResponse = await RestfulBookerService.deleteBooking(sharedState.bookingId);
});
