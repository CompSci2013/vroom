// e2e/verify-104.js
// Phase 1 Checkpoint Verification for Section 104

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
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', error => {
    consoleErrors.push(`Page Error: ${error.message}`);
  });

  const screenshotDir = path.join(__dirname, 'screenshots');

  console.log('=== Section 104: Phase 1 Checkpoint Verification ===\n');

  let passCount = 0;
  let failCount = 0;

  const pass = (msg) => { passCount++; console.log(`   PASS: ${msg}\n`); };
  const fail = (msg) => { failCount++; console.log(`   FAIL: ${msg}\n`); };

  try {
    // Test 1: Root Redirect
    console.log('Test 1: Root Redirect');
    await page.goto('http://localhost:4225/', { waitUntil: 'networkidle' });
    if (page.url().includes('/home')) {
      pass('Root URL redirects to /home');
    } else {
      fail(`URL is ${page.url()} (expected /home)`);
    }

    const homeContent = await page.locator('app-home').count();
    if (homeContent === 1) {
      pass('Home component content displays');
    } else {
      fail('Home component not found');
    }

    // Test 2: Navigation Without Reload
    console.log('Test 2: Navigation Without Reload');
    const beforeNav = await page.evaluate(() => window.performance.now());
    await page.click('a[routerlink="/discover"]');
    await page.waitForURL('**/discover');
    const afterNav = await page.evaluate(() => window.performance.now());
    const navTime = afterNav - beforeNav;

    if (page.url().includes('/discover')) {
      pass('URL changes to /discover');
    } else {
      fail(`URL is ${page.url()}`);
    }

    if (navTime < 500) {
      pass(`No page reload (navigation: ${Math.round(navTime)}ms)`);
    } else {
      fail(`Navigation took ${Math.round(navTime)}ms (possible reload)`);
    }

    const discoverContent = await page.locator('app-discover').count();
    if (discoverContent === 1) {
      pass('Discover component content displays');
    } else {
      fail('Discover component not found');
    }

    // Test 3: Active Link Highlighting
    console.log('Test 3: Active Link Highlighting');
    const discoverLinkClasses = await page.locator('a[routerlink="/discover"]').getAttribute('class');
    if (discoverLinkClasses && discoverLinkClasses.includes('nav-link-active')) {
      pass('Discover link has brighter background (active class)');
    } else {
      fail(`Discover link classes: ${discoverLinkClasses}`);
    }

    await page.click('a[routerlink="/home"]');
    await page.waitForURL('**/home');
    const homeLinkClasses = await page.locator('a[routerlink="/home"]').getAttribute('class');
    if (homeLinkClasses && homeLinkClasses.includes('nav-link-active')) {
      pass('Home link now has brighter background (active class)');
    } else {
      fail(`Home link classes: ${homeLinkClasses}`);
    }

    // Test 4: Browser History
    console.log('Test 4: Browser History');
    // Navigate: Home -> Discover -> Home -> Discover
    await page.click('a[routerlink="/discover"]');
    await page.waitForURL('**/discover');
    await page.click('a[routerlink="/home"]');
    await page.waitForURL('**/home');
    await page.click('a[routerlink="/discover"]');
    await page.waitForURL('**/discover');

    // Test back button
    await page.goBack();
    await page.waitForURL('**/home');
    if (page.url().includes('/home')) {
      pass('Back button returns to Home without reload');
    } else {
      fail(`After back, URL is ${page.url()}`);
    }

    // Test forward button
    await page.goForward();
    await page.waitForURL('**/discover');
    if (page.url().includes('/discover')) {
      pass('Forward button returns to Discover without reload');
    } else {
      fail(`After forward, URL is ${page.url()}`);
    }

    // Test 5: Direct URL Access
    console.log('Test 5: Direct URL Access');
    await page.goto('http://localhost:4225/discover', { waitUntil: 'networkidle' });
    const directDiscoverContent = await page.locator('app-discover').count();
    if (directDiscoverContent === 1) {
      pass('Direct URL access to /discover works');
    } else {
      fail('Discover component not loaded via direct URL');
    }

    const directDiscoverLinkClasses = await page.locator('a[routerlink="/discover"]').getAttribute('class');
    if (directDiscoverLinkClasses && directDiscoverLinkClasses.includes('nav-link-active')) {
      pass('Discover link is highlighted on direct access');
    } else {
      fail('Discover link not highlighted on direct access');
    }

    // Test 6: Popout Route
    console.log('Test 6: Popout Route');
    await page.goto('http://localhost:4225/popout', { waitUntil: 'networkidle' });
    const popoutContent = await page.locator('app-popout').count();
    if (popoutContent === 1) {
      pass('Popout component content displays');
    } else {
      fail('Popout component not found');
    }

    // Take final screenshot showing Phase 1 complete
    const phase1Screenshot = path.join(screenshotDir, '104-phase1-checkpoint.png');
    await page.goto('http://localhost:4225/discover', { waitUntil: 'networkidle' });
    await page.screenshot({ path: phase1Screenshot, fullPage: true });
    console.log(`Screenshot saved: ${phase1Screenshot}\n`);

    // Console Errors Check
    console.log('Console Errors Check');
    if (consoleErrors.length === 0) {
      pass('No console errors during tests');
    } else {
      fail(`${consoleErrors.length} console errors found`);
      consoleErrors.forEach(e => console.log(`      - ${e}`));
    }

    // Summary
    console.log('=== Phase 1 Checkpoint Summary ===\n');
    console.log(`   Passed: ${passCount}`);
    console.log(`   Failed: ${failCount}`);
    console.log();

    if (failCount === 0) {
      console.log('   ✓ PHASE 1 COMPLETE: All checkpoint tests passed!\n');
      console.log('   The routing skeleton is ready. URL-First state management can now be built.\n');
    } else {
      console.log('   ✗ PHASE 1 INCOMPLETE: Some tests failed. Review the failures above.\n');
    }

  } catch (error) {
    console.log(`ERROR: ${error.message}`);
  } finally {
    await browser.close();
  }
})();
