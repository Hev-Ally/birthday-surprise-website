const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const mobileViewports = [320, 375, 390, 430];
const websiteUrl = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

test.use({ hasTouch: true });

async function tapIllustration(page, locator) {
    const box = await locator.boundingBox();
    expect(box).not.toBeNull();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
}

async function expectIllustrationInside(locator, container) {
    const illustrationBox = await locator.boundingBox();
    const containerBox = await container.boundingBox();

    expect(illustrationBox).not.toBeNull();
    expect(containerBox).not.toBeNull();
    expect(illustrationBox.x).toBeGreaterThanOrEqual(containerBox.x);
    expect(illustrationBox.y).toBeGreaterThanOrEqual(containerBox.y);
    expect(illustrationBox.x + illustrationBox.width)
        .toBeLessThanOrEqual(containerBox.x + containerBox.width);
    expect(illustrationBox.y + illustrationBox.height)
        .toBeLessThanOrEqual(containerBox.y + containerBox.height);
}

for (const width of mobileViewports) {
    test(`interactive hearts stay clear at ${width}px and still react to taps`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(websiteUrl);
        await page.waitForLoadState('load');

        const teddy = page.locator('#welcomeSection .teddy-illustration');
        const welcomeHeart = page.locator('#welcomeSection .welcome-heart');

        await expect(teddy).toBeVisible();
        await tapIllustration(page, welcomeHeart);
        await expect(welcomeHeart).toHaveClass(/is-reacting/);
        await expect.poll(() => page.locator('.illustration-particle-heart').count())
            .toBeGreaterThan(0);
        await page.waitForTimeout(230);

        const teddyHeartOverlap = await page.evaluate(() => {
            const teddyRect = document.querySelector('#welcomeSection .teddy-illustration').getBoundingClientRect();
            const heartRect = document.querySelector('#welcomeSection .welcome-heart').getBoundingClientRect();
            return teddyRect.left < heartRect.right && teddyRect.right > heartRect.left &&
                teddyRect.top < heartRect.bottom && teddyRect.bottom > heartRect.top;
        });
        expect(teddyHeartOverlap).toBe(false);

        await page.locator('#startButton').click();
        await expect(page.locator('#loveStory')).toBeVisible();
        const chapterOneHeart = page.locator('#loveStory .photo-placeholder .heart-illustration');
        const chapterOnePhoto = page.locator('#loveStory .photo-placeholder').first();
        await expect(chapterOneHeart).toBeVisible();
        await tapIllustration(page, chapterOneHeart);
        await expect(chapterOneHeart).toHaveClass(/is-reacting/);
        await page.waitForTimeout(230);
        await expectIllustrationInside(chapterOneHeart, chapterOnePhoto);

        await page.locator('#nextChapterButton').click();
        await expect(page.locator('#reasonsSection')).toBeVisible();
        const chapterTwoHeart = page.locator('#reasonsSection .photo-placeholder .heart-illustration');
        const chapterTwoPhoto = page.locator('#reasonsSection .photo-placeholder').first();
        await expect(chapterTwoHeart).toBeVisible();
        await tapIllustration(page, chapterTwoHeart);
        await expect(chapterTwoHeart).toHaveClass(/is-reacting/);
        await page.waitForTimeout(230);
        await expectIllustrationInside(chapterTwoHeart, chapterTwoPhoto);
    });
}
