const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const a = Object.fromEntries(process.argv.slice(2).map(s => { const i = s.indexOf('='); return [s.slice(0,i), s.slice(i+1)]; }));
  const w = +a.w || 1600, h = +a.h || 800;
  const out = a.out || 'cover.png';
  const params = new URLSearchParams({
    w, h, seed: a.seed || 'trainio', theme: a.theme || 'dark',
    variant: a.variant || 'auto', chrome: a.chrome || 'on', eyebrow: a.eyebrow || '', wordmark: a.wordmark || 'Trainio'
  }).toString();
  const url = 'file://' + path.resolve(__dirname, 'cover.html') + '?' + params;
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction('window.__ready===true', { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(150);
  const el = await page.$('#cover');
  await el.screenshot({ path: out, type: 'png' });
  await browser.close();
  console.log('saved', out, w + 'x' + h);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
