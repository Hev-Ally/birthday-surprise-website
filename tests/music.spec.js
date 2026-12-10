const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const mobileViewports = [320, 375, 390, 430];
const websiteUrl = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

test.use({ hasTouch: true });

async function tap(page, locator) {
    const box = await locator.boundingBox();
    expect(box).not.toBeNull();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
}

for (const width of mobileViewports) {
    test(`background music loads and its touch control works at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.addInitScript(() => {
            const originalPlay = HTMLMediaElement.prototype.play;
            window.backgroundMusicPlayAttempts = 0;
            HTMLMediaElement.prototype.play = function () {
                window.backgroundMusicPlayAttempts++;
                return originalPlay.call(this);
            };
        });
        await page.goto(websiteUrl);
        await page.waitForLoadState('load');

        const audio = page.locator('#backgroundMusic');
        const musicControl = page.locator('#musicControlButton');

        await page.waitForFunction(() => {
            const player = document.querySelector('#backgroundMusic');
            return player.readyState >= HTMLMediaElement.HAVE_METADATA &&
                Number.isFinite(player.duration) && player.duration > 0;
        });
        expect(await audio.evaluate(player => player.error)).toBeNull();
        await expect.poll(() => page.evaluate(() => window.backgroundMusicPlayAttempts))
            .toBeGreaterThan(0);

        const controlBox = await musicControl.boundingBox();
        expect(controlBox).not.toBeNull();
        expect(controlBox.x).toBeGreaterThanOrEqual(0);
        expect(controlBox.y).toBeGreaterThanOrEqual(0);
        expect(controlBox.x + controlBox.width).toBeLessThanOrEqual(width);
        await expect(musicControl).toBeEnabled();

        if (await audio.evaluate(player => player.paused)) {
            await expect(page.locator('#musicStatus'))
                .toContainText('Autoplay was blocked. Tap Start or the music button to begin.');
        }

        const attemptsBeforeStart = await page.evaluate(() => window.backgroundMusicPlayAttempts);
        await tap(page, page.locator('#startButton'));
        await expect.poll(() => page.evaluate(() => window.backgroundMusicPlayAttempts))
            .toBeGreaterThan(attemptsBeforeStart);
        await expect(page.locator('#loveStory')).toBeVisible();
        await expect.poll(() => audio.evaluate(player => player.paused)).toBe(false);
        await expect(musicControl).toHaveAttribute('aria-pressed', 'true');
        await expect.poll(() => audio.evaluate(player => player.volume))
            .toBeGreaterThanOrEqual(0.34);

        const timeBeforeNavigation = await audio.evaluate(player => player.currentTime);
        await page.locator('#nextChapterButton').click();
        await expect(page.locator('#reasonsSection')).toBeVisible();
        await page.waitForTimeout(450);
        const timeAfterNavigation = await audio.evaluate(player => player.currentTime);
        expect(timeAfterNavigation).toBeGreaterThan(timeBeforeNavigation + 0.3);

        await tap(page, musicControl);
        await expect.poll(() => audio.evaluate(player => player.paused)).toBe(true);
        await expect(musicControl).toHaveAttribute('aria-pressed', 'false');

        await tap(page, musicControl);
        await expect.poll(() => audio.evaluate(player => player.paused)).toBe(false);
        await expect(musicControl).toHaveAttribute('aria-pressed', 'true');
    });
}

test('music playback errors show a retry message and keep the control available', async ({ page }) => {
    await page.goto(websiteUrl);
    await page.locator('#backgroundMusic').evaluate(player => {
        player.dispatchEvent(new Event('error'));
    });

    await expect(page.locator('#musicWidget')).toHaveClass(/has-error/);
    await expect(page.locator('#musicStatus'))
        .toContainText('Tap the music button to try again');
    await expect(page.locator('#musicControlButton'))
        .toHaveAttribute('aria-label', 'Music unavailable. Tap to try again.');
    await expect(page.locator('#musicControlButton')).toBeEnabled();
});
