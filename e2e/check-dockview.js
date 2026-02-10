// e2e/check-dockview.js
// Playwright script to verify dockview panel rendering

const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Collect console logs
  const consoleLogs = [];
  page.on('console', msg => {
    const text = msg.text();
    consoleLogs.push({ type: msg.type(), text });
    if (text.includes('[DockviewStats]')) {
      console.log(`[CONSOLE] ${text}`);
    }
  });

  // Navigate to vroom discover page
  console.log('Navigating to vroom discover page...');
  await page.goto('http://localhost:4225/automobiles/discover?page=1&size=10');

  // Wait for page to load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000); // Extra time for dockview to initialize

  console.log('\n=== Checking Dockview Statistics Panel ===\n');

  // Check if dockview-statistics panel exists
  const dockviewPanel = await page.locator('.dockview-statistics-container').first();
  const dockviewExists = await dockviewPanel.count() > 0;
  console.log(`Dockview container exists: ${dockviewExists}`);

  if (dockviewExists) {
    // Check dockview wrapper
    const dockviewWrapper = await page.locator('.dockview-wrapper').first();
    const wrapperBox = await dockviewWrapper.boundingBox();
    console.log(`Dockview wrapper size: ${wrapperBox?.width}x${wrapperBox?.height}`);

    // Check for dockview internal elements
    const dockviewRoot = await page.locator('.dockview-theme-dark').count();
    console.log(`Dockview theme-dark elements: ${dockviewRoot}`);

    // Check for tabs
    const tabs = await page.locator('.dv-tabs-container .tab, .dockview-vue .tab, [class*="tab"]').allTextContents();
    console.log(`Tabs found: ${tabs.length}`);
    tabs.forEach((tab, i) => console.log(`  Tab ${i + 1}: "${tab.trim()}"`));

    // Check for chart wrappers in hidden container
    const hiddenCharts = await page.locator('.charts-hidden-container .chart-wrapper').count();
    console.log(`Charts in hidden container: ${hiddenCharts}`);

    // Check for chart wrappers with data-chart-id
    const chartIds = await page.locator('[data-chart-id]').evaluateAll(els =>
      els.map(el => ({
        id: el.getAttribute('data-chart-id'),
        display: window.getComputedStyle(el).display,
        parent: el.parentElement?.className
      }))
    );
    console.log(`\nChart elements with data-chart-id:`);
    chartIds.forEach(c => console.log(`  - ${c.id}: display=${c.display}, parent=${c.parent}`));

    // Check for dockview panels
    const panels = await page.locator('.dv-resize-container, .groupview, [class*="panel"]').count();
    console.log(`\nDockview panels/containers: ${panels}`);

    // Check for base-chart components
    const baseCharts = await page.locator('app-base-chart').count();
    console.log(`app-base-chart components: ${baseCharts}`);

    // Check for Plotly charts
    const plotlyCharts = await page.locator('.js-plotly-plot, .plotly').count();
    console.log(`Plotly chart elements: ${plotlyCharts}`);

    // Check the actual dockview content
    const dockviewContent = await page.locator('.dockview-chart-content').count();
    console.log(`Dockview chart content wrappers: ${dockviewContent}`);
  }

  // Print relevant console logs
  console.log('\n=== DockviewStats Console Logs ===\n');
  const dockviewLogs = consoleLogs.filter(l => l.text.includes('[DockviewStats]'));
  if (dockviewLogs.length === 0) {
    console.log('No [DockviewStats] logs found');
  }

  // Take screenshot
  await page.screenshot({ path: 'e2e/screenshots/dockview-check.png', fullPage: true });
  console.log('\nScreenshot saved to e2e/screenshots/dockview-check.png');

  await browser.close();
})();
