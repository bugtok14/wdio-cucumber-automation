import { Then } from '@cucumber/cucumber';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { sharedState } from '../support/sharedState.js';
import { resolveLocator } from '../support/utils/locatorResolver';

const dirname = url.fileURLToPath(new URL('.', import.meta.url));
const payloadPath = path.resolve(dirname, '../utilities/services/templates/restful_booker_payload.json');
const { defaultPayload, updatePayload } = JSON.parse(fs.readFileSync(payloadPath, 'utf-8'));

Then(/^I expect that element "([^"]+)" is displayed$/, async (locatorPath: string) => {
    const locator = resolveLocator(locatorPath);
    await expect($(locator)).toBeDisplayed();
});

Then(/^I expect that element "([^"]+)" is not displayed$/, async (locatorPath: string) => {
    const locator = resolveLocator(locatorPath);
    await expect($(locator)).not.toBeDisplayed();
});

Then(/^I expect that element "([^"]+)" does exist$/, async (locatorPath: string) => {
    const locator = resolveLocator(locatorPath);
    const elem = await $(locator);
    await expect(elem).toBeExisting();
});

Then(/^I expect that element "([^"]+)" does not exist$/, async (locatorPath: string) => {
    const locator = resolveLocator(locatorPath);
    const elem = await $(locator);
    await expect(elem).not.toBeExisting();
});

Then(/^I expect that element "([^"]+)" contains the text "([^"]+)"$/, async (locatorPath: string, expectedText: string) => {
    const locator = resolveLocator(locatorPath);
    const elem = await $(locator);
    await expect(elem).toHaveText(expect.stringContaining(expectedText));
});

Then(/^the response status should be "(\d+)"$/, async (expectedStatus: string) => {
    expect(sharedState.apiResponse.status).toEqual(parseInt(expectedStatus, 10));
});

Then(/^the response should contain a valid booking ID$/, async () => {
    expect(sharedState.apiResponse.data.bookingid).toBeDefined();
    expect(typeof sharedState.apiResponse.data.bookingid).toEqual('number');
});

Then(/^the booking details should match the created data$/, async () => {
    expect(sharedState.apiResponse.data.firstname).toEqual(defaultPayload.firstname);
    expect(sharedState.apiResponse.data.lastname).toEqual(defaultPayload.lastname);
});

Then(/^the updated dates should be reflected in the response$/, async () => {
    expect(sharedState.apiResponse.data.bookingdates.checkin).toEqual(updatePayload.bookingdates.checkin);
    expect(sharedState.apiResponse.data.bookingdates.checkout).toEqual(updatePayload.bookingdates.checkout);
});

Then(/^the response body should contain "(.*)"$/, async (expectedText: string) => {
    expect(sharedState.apiResponse.data).toContain(expectedText);
});
