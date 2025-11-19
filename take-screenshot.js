const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  await page.goto('http://localhost:3000/login');
  await page.screenshot({ path: 'screenshot-login.png', fullPage: true });

  await browser.close();
  console.log('Screenshot saved to screenshot-login.png');
})();
