const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    outputDir: 'C:/Temp/birthday-playwright-results',
    reporter: 'list'
});

