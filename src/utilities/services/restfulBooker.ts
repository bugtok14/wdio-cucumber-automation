import axios from 'axios';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const dirname = url.fileURLToPath(new URL('.', import.meta.url));
const envPath = path.resolve(dirname, '../../../.env.json');
const envConfig = JSON.parse(fs.readFileSync(envPath, 'utf-8'));

const BASE_URL = 'https://restful-booker.herokuapp.com';

export default class RestfulBookerService {
    static async generateToken(username = envConfig.api.username, password = envConfig.api.password) {
        const response = await axios.post(`${BASE_URL}/auth`, { username, password });
        return response.data.token;
    }

    static async createBooking(payload: any) {
        return axios.post(`${BASE_URL}/booking`, payload, {
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            validateStatus: () => true
        });
    }

    static async getBooking(id: number) {
        return axios.get(`${BASE_URL}/booking/${id}`, {
            headers: { 'Accept': 'application/json' },
            validateStatus: () => true
        });
    }

    static async updateBooking(id: number, token: string, payload: any) {
        return axios.put(`${BASE_URL}/booking/${id}`, payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            },
            validateStatus: () => true
        });
    }

    static async deleteBooking(id: number, token?: string) {
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) { headers['Cookie'] = `token=${token}`; }
        
        return axios.delete(`${BASE_URL}/booking/${id}`, {
            headers,
            validateStatus: () => true
        });
    }
}
