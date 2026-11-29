const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureSwagger() {
    const browser = await chromium.launch({ headless: true });

    // 1. Swagger UI desktop
    const page1 = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
    });
    const swaggerPath = path.resolve('/tmp/api-inventario-ti/tools/swagger-offline.html');
    await page1.goto(`file://${swaggerPath}`);
    await page1.waitForTimeout(5000);
    await page1.screenshot({ path: '/tmp/api-inventario-ti/docs/img/swagger-desktop.png', fullPage: true });
    console.log('Swagger desktop screenshot captured');

    // 2. Swagger UI mobile
    const page2 = await browser.newPage({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true
    });
    await page2.goto(`file://${swaggerPath}`);
    await page2.waitForTimeout(5000);
    await page2.screenshot({ path: '/tmp/api-inventario-ti/docs/img/swagger-mobile.png', fullPage: true });
    console.log('Swagger mobile screenshot captured');

    await browser.close();
    console.log('Swagger screenshots captured');
}

captureSwagger().catch(console.error);