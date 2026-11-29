const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureScreenshots() {
    const browser = await chromium.launch({ headless: true });

    // 1. Desktop screenshot - terminal demo
    const page1 = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
    });
    const demoPath = path.resolve('/tmp/api-inventario-ti/tools/demo-terminal.html');
    await page1.goto(`file://${demoPath}`);
    await page1.waitForTimeout(15000); // Wait for some commands to run
    await page1.screenshot({ path: '/tmp/api-inventario-ti/docs/img/terminal-desktop.png', fullPage: true });
    console.log('Desktop terminal screenshot captured');

    // 2. Mobile screenshot - terminal demo
    const page2 = await browser.newPage({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true
    });
    await page2.goto(`file://${demoPath}`);
    await page2.waitForTimeout(15000);
    await page2.screenshot({ path: '/tmp/api-inventario-ti/docs/img/terminal-mobile.png', fullPage: true });
    console.log('Mobile terminal screenshot captured');

    // 3. Swagger UI desktop (start a mock API and capture swagger)
    const { createApp } = require('/tmp/api-inventario-ti/dist/app.js');
    // Since we can't easily start the API, let's capture the Swagger UI from the HTML demo
    const page3 = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
    });

    // Create a simple Swagger UI page for screenshot
    const swaggerHtml = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Swagger UI - API de Inventário de TI</title>
    <link rel="stylesheet" type="text/css" href="https://unpkg.com/swagger-ui-dist@5.9.0/swagger-ui.css" />
    <style>
        html, body { margin: 0; padding: 0; height: 100%; }
        #swagger-ui { height: 100%; }
        .topbar { display: none; }
    </style>
</head>
<body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5.9.0/swagger-ui-bundle.js"></script>
    <script>
        window.onload = function() {
            SwaggerUIBundle({
                url: 'http://localhost:3000/docs/swagger.json',
                dom_id: '#swagger-ui',
                presets: [SwaggerUIBundle.presets.apis],
                layout: 'BaseLayout',
                deepLinking: true
            });
        };
    </script>
</body>
</html>
    `;

    const swaggerPath = '/tmp/api-inventario-ti/tools/swagger-demo.html';
    fs.writeFileSync(swaggerPath, swaggerHtml);

    await page3.goto(`file://${swaggerPath}`);
    await page3.waitForTimeout(5000);
    await page3.screenshot({ path: '/tmp/api-inventario-ti/docs/img/swagger-desktop.png', fullPage: true });
    console.log('Swagger desktop screenshot captured');

    // 4. Swagger UI mobile
    const page4 = await browser.newPage({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true
    });
    await page4.goto(`file://${swaggerPath}`);
    await page4.waitForTimeout(5000);
    await page4.screenshot({ path: '/tmp/api-inventario-ti/docs/img/swagger-mobile.png', fullPage: true });
    console.log('Swagger mobile screenshot captured');

    await browser.close();
    console.log('All screenshots captured');
}

captureScreenshots().catch(console.error);