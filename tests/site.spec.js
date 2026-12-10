
const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

test('Check illustrations after chapter navigation', async ({ page }) => {
    const websitePath = path.resolve(__dirname, '../index.html');

    await page.goto(pathToFileURL(websitePath).href);
    await page.waitForLoadState('load');

    async function inspectIllustrations(sectionName) {
        const report = await page.evaluate(() => {
            return [...document.querySelectorAll(
                '.flower-illustration, .envelope-illustration, .heart-illustration, .teddy-illustration'
            )].map(element => {
                const style = getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return {
                    illustration: element.className.baseVal || element.className,
                    section: element.closest('section')?.id || 'unknown',
                    visible: rect.width > 0 &&
                        rect.height > 0 &&
                        style.visibility !== 'hidden',
                    animation: style.animationName,
                    transform: style.transform
                };
            });
        });

        console.log(`ILLUSTRATIONS IN ${sectionName}:`);
        console.log(JSON.stringify(report, null, 2));
    }

    await page.locator('#startButton').click();
    await expect(page.locator('#loveStory')).toBeVisible();
    await page.waitForTimeout(500);
    await inspectIllustrations('LOVE STORY');

    await page.locator('#nextChapterButton').click();
    await expect(page.locator('#reasonsSection')).toBeVisible();
    await page.waitForTimeout(500);
    await inspectIllustrations('REASONS');
});
