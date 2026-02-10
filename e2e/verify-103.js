// e2e/verify-103.js
// Visual verification for Section 103: Routing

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

  console.log('=== Section 103 Visual Verification ===\n');

  try {
    // 1. Test redirect from root to /home
    console.log('1. Testing redirect from root to /home...');
    await page.goto('http://localhost:4225/', { waitUntil: 'networkidle' });
    const redirectedUrl = page.url();
    if (redirectedUrl.includes('/home')) {
      console.log(`   PASS: Redirected to ${redirectedUrl}\n`);
    } else {
      console.log(`   FAIL: URL is ${redirectedUrl} (expected /home)\n`);
    }

    // Take screenshot of home page
    const homeScreenshot = path.join(screenshotDir, '103-routing-home.png');
    await page.screenshot({ path: homeScreenshot, fullPage: true });
    console.log(`   Screenshot saved: ${homeScreenshot}\n`);

    // 2. Verify Home component content
    console.log('2. Checking Home component content...');
    const homeH1 = await page.locator('app-home h1').textContent();
    if (homeH1.includes('Welcome to Vroom')) {
      console.log('   PASS: Home component shows "Welcome to Vroom"\n');
    } else {
      console.log(`   FAIL: Home h1 is "${homeH1}"\n`);
    }

    // 3. Check router-outlet exists
    console.log('3. Checking router-outlet exists...');
    const routerOutlet = await page.locator('router-outlet').count();
    if (routerOutlet === 1) {
      console.log('   PASS: router-outlet is present\n');
    } else {
      console.log(`   FAIL: router-outlet count is ${routerOutlet}\n`);
    }

    // 4. Check active link styling on Home
    console.log('4. Checking active link styling on Home...');
    const homeLink = page.locator('a.nav-link[href="/home"], a[routerlink="/home"]');
    const homeLinkClasses = await homeLink.getAttribute('class');
    if (homeLinkClasses && homeLinkClasses.includes('nav-link-active')) {
      console.log('   PASS: Home link has nav-link-active class\n');
    } else {
      console.log(`   FAIL: Home link classes are "${homeLinkClasses}"\n`);
    }

    // 5. Navigate to Discover (test routerLink)
    console.log('5. Testing navigation to Discover...');
    await page.click('a[routerlink="/discover"], a.nav-link:has-text("Discover")');
    await page.waitForURL('**/discover');
    const discoverUrl = page.url();
    if (discoverUrl.includes('/discover')) {
      console.log(`   PASS: Navigated to ${discoverUrl}\n`);
    } else {
      console.log(`   FAIL: URL is ${discoverUrl}\n`);
    }

    // Take screenshot of discover page (now with popout button)
    const discoverScreenshot = path.join(screenshotDir, '103-routing-discover.png');
    await page.screenshot({ path: discoverScreenshot, fullPage: true });
    console.log(`   Screenshot saved: ${discoverScreenshot}\n`);

    // 6. Verify Discover component content
    console.log('6. Checking Discover component content...');
    const discoverH1 = await page.locator('app-discover h1').textContent();
    if (discoverH1.includes('Discover Vehicles')) {
      console.log('   PASS: Discover component shows "Discover Vehicles"\n');
    } else {
      console.log(`   FAIL: Discover h1 is "${discoverH1}"\n`);
    }

    // 7. Check hint box on Discover page
    console.log('7. Checking hint box on Discover page...');
    const hint = await page.locator('.hint').textContent();
    if (hint.includes('URL bar')) {
      console.log('   PASS: Hint about URL bar is present\n');
    } else {
      console.log(`   FAIL: Hint text is "${hint}"\n`);
    }

    // 8. Check active link styling on Discover
    console.log('8. Checking active link styling on Discover...');
    const discoverLink = page.locator('a[routerlink="/discover"], a.nav-link:has-text("Discover")');
    const discoverLinkClasses = await discoverLink.getAttribute('class');
    if (discoverLinkClasses && discoverLinkClasses.includes('nav-link-active')) {
      console.log('   PASS: Discover link has nav-link-active class\n');
    } else {
      console.log(`   FAIL: Discover link classes are "${discoverLinkClasses}"\n`);
    }

    // 9. Check pop-out button exists on Discover page
    console.log('9. Checking pop-out button on Discover page...');
    const popoutButton = await page.locator('button.popout-button').count();
    if (popoutButton === 1) {
      console.log('   PASS: Pop-out button is present\n');
    } else {
      console.log(`   FAIL: Pop-out button count is ${popoutButton}\n`);
    }

    // 10. Check pop-out demo section
    console.log('10. Checking pop-out demo section...');
    const popoutDemo = await page.locator('.popout-demo h2').textContent();
    if (popoutDemo.includes('Pop-Out Demo')) {
      console.log('   PASS: Pop-Out Demo section is present\n');
    } else {
      console.log(`   FAIL: Pop-out demo h2 is "${popoutDemo}"\n`);
    }

    // 11. Test pop-out button opens new window
    console.log('11. Testing pop-out button opens new window...');
    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      page.click('button.popout-button')
    ]);
    await popup.waitForLoadState('networkidle');
    const popupUrl = popup.url();
    if (popupUrl.includes('/popout')) {
      console.log(`   PASS: Pop-out window opened with URL ${popupUrl}\n`);
    } else {
      console.log(`   FAIL: Pop-out window URL is ${popupUrl}\n`);
    }

    // Verify popout content in the new window
    const popupH1 = await popup.locator('app-popout h1').textContent();
    if (popupH1.includes('Popout Window')) {
      console.log('   PASS: Pop-out window shows correct content\n');
    } else {
      console.log(`   FAIL: Pop-out h1 is "${popupH1}"\n`);
    }

    // Take screenshot of popout window
    const popoutScreenshot = path.join(screenshotDir, '103-routing-popout.png');
    await popup.screenshot({ path: popoutScreenshot, fullPage: true });
    console.log(`   Screenshot saved: ${popoutScreenshot}\n`);

    await popup.close();

    // 12. Test browser back button
    console.log('12. Testing browser back button...');
    await page.goto('http://localhost:4225/home', { waitUntil: 'networkidle' });
    await page.click('a[routerlink="/discover"], a.nav-link:has-text("Discover")');
    await page.waitForURL('**/discover');
    await page.goBack();
    await page.waitForURL('**/home');
    const backUrl = page.url();
    if (backUrl.includes('/home')) {
      console.log(`   PASS: Back button returned to ${backUrl}\n`);
    } else {
      console.log(`   FAIL: After back, URL is ${backUrl}\n`);
    }

    // 13. Verify SPA navigation (no full page reload)
    console.log('13. Verifying SPA navigation (no full page reload)...');
    const beforeNav = await page.evaluate(() => window.performance.now());
    await page.click('a[routerlink="/discover"], a.nav-link:has-text("Discover")');
    await page.waitForURL('**/discover');
    const afterNav = await page.evaluate(() => window.performance.now());
    const navTime = afterNav - beforeNav;
    if (navTime < 1000) {
      console.log(`   PASS: Navigation completed in ${Math.round(navTime)}ms (SPA-style)\n`);
    } else {
      console.log(`   WARN: Navigation took ${Math.round(navTime)}ms (might be full reload)\n`);
    }

    // 14. Console errors check
    console.log('14. Console errors check...');
    if (consoleErrors.length === 0) {
      console.log('   PASS: No console errors\n');
    } else {
      console.log(`   FAIL: ${consoleErrors.length} console errors:\n`);
      consoleErrors.forEach(e => console.log(`      - ${e}`));
      console.log();
    }

    // Summary
    console.log('=== Verification Complete ===\n');

    console.log('Screenshots saved:');
    console.log(`  - ${homeScreenshot}`);
    console.log(`  - ${discoverScreenshot}`);
    console.log(`  - ${popoutScreenshot}`);

  } catch (error) {
    console.log(`ERROR: ${error.message}`);
  } finally {
    await browser.close();
  }
})();
