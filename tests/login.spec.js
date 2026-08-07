require('dotenv').config();

console.log(process.env.BASE_URL);

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const loginData = require('../data/LoginData');

test('TC001 - Login berhasil', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(
        process.env.LOGIN_USERNAME,
        process.env.LOGIN_PASSWORD
    );
    await expect(page).toHaveURL(/inventory/);
});

loginData.forEach((data) => {

    test(`TC Login Gagal - ${data.name}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            data.username,
            data.password
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toBeVisible();

    });

});