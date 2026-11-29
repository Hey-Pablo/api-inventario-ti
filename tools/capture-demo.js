const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureDemo() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        recordVideo: {
            dir: '/tmp/api-inventario-ti/docs',
            size: { width: 1280, height: 800 }
        }
    });

    const page = await context.newPage();

    // Load the demo terminal HTML
    const demoPath = path.resolve('/tmp/api-inventario-ti/tools/demo-terminal.html');
    await page.goto(`file://${demoPath}`);

    // Wait for the animation to complete (15-18 seconds for ~20s target)
    await page.waitForTimeout(17500);

    await context.close();
    await browser.close();

    // Find the video file
    const videoDir = '/tmp/api-inventario-ti/docs';
    const files = fs.readdirSync(videoDir).filter(f => f.endsWith('.webm'));
    if (files.length > 0) {
        const latestVideo = files.sort((a, b) =>
            fs.statSync(path.join(videoDir, b)).mtime - fs.statSync(path.join(videoDir, a)).mtime
        )[0];
        console.log('Video captured:', path.join(videoDir, latestVideo));

        // Also take a screenshot for verification
        const browser2 = await chromium.launch({ headless: true });
        const page2 = await browser2.newPage({ viewport: { width: 1280, height: 800 } });
        await page2.goto(`file://${demoPath}`);
        await page2.waitForTimeout(8500); // Middle frame for 17.5s video at half
        await page2.screenshot({ path: '/tmp/api-inventario-ti/docs/middle-frame.png', fullPage: true });
        await browser2.close();
        console.log('Middle frame screenshot saved');
    }
}

captureDemo().catch(console.error);