// e2e/audit-app.js
// Full application audit - captures screenshots of all routes

const { chromium } = require('@playwright/test');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  const page = await context.newPage();

  // Collect console errors
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push({ route: page.url(), error: msg.text() });
    }
  });
  page.on('pageerror', error => {
    consoleErrors.push({ route: page.url(), error: `Page Error: ${error.message}` });
  });

  const screenshotDir = path.join(__dirname, 'screenshots');
  const routes = [
    { path: '/home', name: 'audit-home' },
    { path: '/discover', name: 'audit-discover' },
    { path: '/popout', name: 'audit-popout' }
  ];

  console.log('=== Application Audit ===\n');

  for (const route of routes) {
    console.log(`Checking ${route.path}...`);
    try {
      await page.goto(`http://localhost:4226${route.path}`, { waitUntil: 'networkidle', timeout: 10000 });
      const screenshotPath = path.join(screenshotDir, `${route.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`   Screenshot: ${screenshotPath}`);
    } catch (err) {
      console.log(`   ERROR: ${err.message}`);
    }
  }

  console.log('\n=== Console Errors Found ===\n');
  if (consoleErrors.length === 0) {
    console.log('   None');
  } else {
    consoleErrors.forEach(e => {
      console.log(`   Route: ${e.route}`);
      console.log(`   Error: ${e.error}\n`);
    });
  }

  await browser.close();
})();
