// e2e/verify-102.js
// Visual verification for Section 102: App Shell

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

  console.log('=== Section 102 Visual Verification ===\n');

  try {
    // Navigate to the app
    console.log('1. Navigating to http://localhost:4225...');
    await page.goto('http://localhost:4225', { waitUntil: 'networkidle' });
    console.log('   PASS: Page loaded\n');

    // Take screenshot of the shell
    const screenshotPath = path.join(screenshotDir, '102-app-shell.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`   Screenshot saved: ${screenshotPath}\n`);

    // Check for header element
    console.log('2. Checking header exists...');
    const header = await page.locator('header.app-header').count();
    if (header === 1) {
      console.log('   PASS: Header element exists\n');
    } else {
      console.log(`   FAIL: Header element count is ${header} (expected 1)\n`);
    }

    // Check for logo emoji
    console.log('3. Checking logo emoji...');
    const logo = await page.locator('.app-header-logo').textContent();
    if (logo.includes('🚗')) {
      console.log('   PASS: Logo emoji (🚗) present\n');
    } else {
      console.log(`   FAIL: Logo is "${logo}" (expected 🚗)\n`);
    }

    // Check for title
    console.log('4. Checking title...');
    const title = await page.locator('.app-header-title').textContent();
    if (title.trim() === 'vroom') {
      console.log('   PASS: Title is "vroom"\n');
    } else {
      console.log(`   FAIL: Title is "${title}" (expected "vroom")\n`);
    }

    // Check for navigation links
    console.log('5. Checking navigation links...');
    const homeLink = await page.locator('a.nav-link[href="/home"]').count();
    const discoverLink = await page.locator('a.nav-link[href="/discover"]').count();
    if (homeLink === 1 && discoverLink === 1) {
      console.log('   PASS: Home and Discover navigation links present\n');
    } else {
      console.log(`   FAIL: Home links: ${homeLink}, Discover links: ${discoverLink} (expected 1 each)\n`);
    }

    // Check for main content area
    console.log('6. Checking main content area...');
    const content = await page.locator('main.app-content').count();
    if (content === 1) {
      console.log('   PASS: Main content area exists\n');
    } else {
      console.log(`   FAIL: Main content area count is ${content} (expected 1)\n`);
    }

    // Check content placeholder text
    console.log('7. Checking content placeholder text...');
    const placeholderText = await page.locator('main.app-content p').textContent();
    if (placeholderText.includes('routing is configured')) {
      console.log('   PASS: Placeholder text present\n');
    } else {
      console.log(`   FAIL: Placeholder text is "${placeholderText}"\n`);
    }

    // Check header background color
    console.log('8. Checking header background color...');
    const headerBgColor = await page.locator('header.app-header').evaluate(el => {
      return window.getComputedStyle(el).backgroundColor;
    });
    // #1976d2 = rgb(25, 118, 210)
    if (headerBgColor === 'rgb(25, 118, 210)') {
      console.log('   PASS: Header background is blue (#1976d2)\n');
    } else {
      console.log(`   FAIL: Header background is "${headerBgColor}" (expected rgb(25, 118, 210))\n`);
    }

    // Check :host flex layout by verifying app-root has display: flex
    console.log('9. Checking :host flex layout...');
    const appRootDisplay = await page.locator('app-root').evaluate(el => {
      return window.getComputedStyle(el).display;
    });
    if (appRootDisplay === 'flex') {
      console.log('   PASS: app-root has display: flex\n');
    } else {
      console.log(`   FAIL: app-root display is "${appRootDisplay}" (expected flex)\n`);
    }

    // Report console errors
    console.log('10. Console errors check...');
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
