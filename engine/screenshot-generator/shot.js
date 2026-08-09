const { chromium } = require('playwright');

// Capture a clean desktop screenshot of a URL (competitor homepage etc.) → PNG.
// Usage: node shot.js url=https://sanalabs.com out=../../articles/<slug>/assets/sana.png [w=1600] [h=1000] [scale=2] [full=false] [wait=900]
(async () => {
  const a = Object.fromEntries(process.argv.slice(2).map(s => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; }));
  const url = a.url;
  if (!url) { console.error('ERR: url= is required'); process.exit(1); }
  const w = +a.w || 1600;          // viewport width (CSS px)
  const h = +a.h || 1000;          // viewport height (above-the-fold capture)
  const scale = +a.scale || 2;     // deviceScaleFactor — 2 = retina-crisp
  const full = a.full === 'true' || a.full === '1';
  const out = a.out || 'screenshot.png';
  const extraWait = +a.wait || 900;

  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: scale,
    locale: 'en-US',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await ctx.newPage();

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  } catch (e) {
    try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); } catch (e2) {}
  }

  // Best-effort consent/cookie dismissal (known CMP buttons first)
  const acceptSelectors = [
    '#onetrust-accept-btn-handler', 'button#hs-eu-confirmation-button',
    '[aria-label="Accept all"]', '[aria-label="Accept All"]',
    '.cky-btn-accept', '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll'
  ];
  for (const sel of acceptSelectors) {
    try { const el = await page.$(sel); if (el) { await el.click({ timeout: 1500 }); break; } } catch (e) {}
  }
  // Text-based fallback
  try {
    for (const t of ['Accept all', 'Accept All', 'Accept cookies', 'I agree', 'Got it', 'Allow all']) {
      const btn = page.getByRole('button', { name: t, exact: false }).first();
      if (await btn.count()) { await btn.click({ timeout: 1500 }).catch(() => {}); break; }
    }
  } catch (e) {}
  // Last resort: hide common fixed consent/cookie containers so they don't sit in the shot
  await page.addStyleTag({ content:
    '[id*="onetrust"],[class*="onetrust"],[id*="cookie"],[class*="cookie"],' +
    '[class*="consent"],[id*="consent"],[class*="cmp"],[aria-label*="cookie"]{display:none!important;visibility:hidden!important}'
  }).catch(() => {});

  await page.waitForTimeout(extraWait);
  await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});

  await page.screenshot({ path: out, type: 'png', fullPage: full });
  await browser.close();
  console.log('saved', out, (full ? 'full-page' : `${w}x${h}`), '@' + scale + 'x');
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
