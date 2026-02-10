// e2e/verify-101.js
// Visual verification for Section 101: Project Cleanup

const { chromium } = require('@playwright/test');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  const page = await context.newPage();

  // Collect console messages
  const consoleLogs = [];
  const consoleErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    } else {
      consoleLogs.push(`[${msg.type()}] ${msg.text()}`);
    }
  });

  page.on('pageerror', error => {
    consoleErrors.push(`Page Error: ${error.message}`);
  });

  const screenshotDir = path.join(__dirname, 'screenshots');

  console.log('=== Section 101 Visual Verification ===\n');

  try {
    // Navigate to the app
    console.log('1. Navigating to http://localhost:4225...');
    await page.goto('http://localhost:4225', { waitUntil: 'networkidle' });
    console.log('   PASS: Page loaded\n');

    // Take screenshot of the clean app
    const screenshotPath = path.join(screenshotDir, '101-project-cleanup.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`   Screenshot saved: ${screenshotPath}\n`);

    // Check page title
    console.log('2. Checking page title...');
    const title = await page.title();
    if (title === 'Vroom - Automobile Discovery') {
      console.log(`   PASS: Title is "${title}"\n`);
    } else {
      console.log(`   FAIL: Title is "${title}" (expected "Vroom - Automobile Discovery")\n`);
    }

    // Check for h1 content
    console.log('3. Checking h1 heading...');
    const h1 = await page.locator('h1').textContent();
    if (h1.trim() === 'vroom') {
      console.log(`   PASS: h1 contains "vroom"\n`);
    } else {
      console.log(`   FAIL: h1 contains "${h1}" (expected "vroom")\n`);
    }

    // Check for tagline
    console.log('4. Checking tagline...');
    const tagline = await page.locator('p').textContent();
    if (tagline.trim() === 'Automobile Discovery Platform') {
      console.log(`   PASS: Tagline is "${tagline.trim()}"\n`);
    } else {
      console.log(`   FAIL: Tagline is "${tagline}" (expected "Automobile Discovery Platform")\n`);
    }

    // Check that Angular logo is NOT present
    console.log('5. Checking Angular logo is removed...');
    const angularLogo = await page.locator('img[alt="Angular Logo"]').count();
    if (angularLogo === 0) {
      console.log('   PASS: Angular logo is not present\n');
    } else {
      console.log('   FAIL: Angular logo is still present\n');
    }

    // Check that documentation links are removed
    console.log('6. Checking documentation links are removed...');
    const tourLink = await page.locator('a[href*="angular.io"]').count();
    if (tourLink === 0) {
      console.log('   PASS: Angular documentation links are removed\n');
    } else {
      console.log(`   FAIL: Found ${tourLink} Angular documentation links\n`);
    }

    // Report console errors
    console.log('7. Console errors check...');
    if (consoleErrors.length === 0) {
      console.log('   PASS: No console errors\n');
    } else {
      console.log(`   FAIL: ${consoleErrors.length} console errors:\n`);
      consoleErrors.forEach(e => console.log(`      - ${e}`));
      console.log();
    }

    // Summary
    console.log('=== Verification Complete ===\n');

    if (consoleLogs.length > 0) {
      console.log('Console logs captured:');
      consoleLogs.forEach(log => console.log(`  ${log}`));
    }

  } catch (error) {
    console.log(`ERROR: ${error.message}`);
  } finally {
    await browser.close();
  }
})();
