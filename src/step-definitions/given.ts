import { Given } from '@cucumber/cucumber';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import RestfulBookerService from '../utilities/services/restfulBooker.js';
import { sharedState } from '../support/sharedState.js';

const dirname = url.fileURLToPath(new URL('.', import.meta.url));
const payloadPath = path.resolve(dirname, '../utilities/services/templates/restful_booker_payload.json');
const { defaultPayload } = JSON.parse(fs.readFileSync(payloadPath, 'utf-8'));

Given(/^I open the (url|site) "([^"]*)"$/, async (action: string, page: string) => {
    await browser.url(page);
});

Given(/^I prepare a new booking payload$/, async () => {
    sharedState.requestPayload = { ...defaultPayload };
});

Given(/^I have an existing booking$/, async () => {
    const res = await RestfulBookerService.createBooking(defaultPayload);
    sharedState.bookingId = res.data.bookingid;
});

Given(/^I have a valid auth token$/, async () => {
    sharedState.authToken = await RestfulBookerService.generateToken();
});
