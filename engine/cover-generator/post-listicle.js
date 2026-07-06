/* Post-publish for the listicle: (1) add reciprocal relatedPosts links; (2) verify the htmlEmbed
   interactive now renders on the live conflict-resolution page (real browser / JS executed). */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'n2w2n2d7',
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false,
});

const NEW = 'best-ai-roleplay-training-healthcare';
const TARGETS = [
  { id: 'ai-roleplay-training-healthcare', name: 'ai-roleplay-training-healthcare (BOFU sibling)' },
  { id: 'v2QPAS0EbzGFgyFjtWfPdJ', name: 'de-escalation-training-healthcare-workers (MOFU pillar)' },
];

(async () => {
  // 1. reciprocal links
  for (const t of TARGETS) {
    try {
      const cur = await client.getDocument(t.id);
      if (!cur) { console.log('MISSING:', t.id); continue; }
      const rp = (cur.relatedPosts || []).slice();
      if (rp.some(r => r._ref === NEW)) { console.log('already linked:', t.name); continue; }
      rp.push({ _type: 'reference', _ref: NEW, _key: 'rellist' + String(t.id).slice(-5) });
      await client.patch(t.id).set({ relatedPosts: rp }).commit();
      console.log('reciprocal added ->', t.name);
    } catch (e) { console.log('reciprocal FAIL', t.name, e.message); }
  }

  // 2. verify the interactive renders (JS executed)
  const url = 'https://www.trainio.ai/blog/conflict-resolution-in-healthcare';
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newContext().then(c => c.newPage());
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(1500);
  const main = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const el = q('#crx');
    const chips = document.querySelectorAll('#crx .chip');
    const body = (document.body.innerText || '');
    return { crxInMain: !!el, chipCount: chips.length,
      hasTapStyle: body.includes('Tap a style'), hasSoundsLike: body.includes('Sounds like'),
      hasAxes: body.includes('Unassertive') || body.includes('· Cooperative') };
  });
  // also scan iframes (in case the front-end renders htmlEmbed sandboxed)
  let frameHit = false;
  for (const f of page.frames()) {
    try { const has = await f.evaluate(() => !!document.querySelector('#crx') || (document.body && document.body.innerText.includes('Sounds like'))); if (has) frameHit = true; } catch (e) {}
  }
  console.log('\\nEMBED CHECK (conflict-resolution live):');
  console.log(JSON.stringify({ ...main, frameHit }, null, 2));
  console.log(main.crxInMain || main.hasSoundsLike || frameHit
    ? '=> INTERACTIVE RENDERS ✅'
    : '=> interactive NOT detected (still fallback/static) ❌');
  await browser.close();
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
