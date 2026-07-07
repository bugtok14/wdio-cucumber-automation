export const login = {
    screen: {
        container: {
            textbox: {
                username: {
                    self: '//input[@name="user-name"]',
                },
                password: {
                    self: '//input[@name="password"]',
                },
            },
            button: {
                sign_in_button: {
                    self: '//input[@id="login-button"]',
                },
            },
            text: {
                error_message: {
                    self: '//h3[@data-test="error"]',
                },
            },
        },
    },
};
