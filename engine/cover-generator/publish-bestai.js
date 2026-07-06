/* Render comparison infographic -> upload 3 assets -> patch 08-sanity.json (cta=demo, inline image after table) -> createOrReplace draft. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/best-ai-roleplay-training-healthcare');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'best-ai-roleplay-training-healthcare';
const TABLE_KEY = 'k2v'; // comparison table — insert infographic after it

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile, sel) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  const el = await page.$(sel || '#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

(async () => {
  await render('comparison.html', 'inline-1-comparison.png');

  const client = createClient({
    projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'n2w2n2d7',
    dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-10-01', token, useCdn: false,
  });
  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id); return a._id;
  };
  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const inlineId = await up('inline-1-comparison.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const ref = (id) => ({ _type: 'reference', _ref: id });
  doc.cover = { _type: 'image', alt: 'A nurse practicing a patient conversation with an AI roleplay tool', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'Healthcare worker practicing a conversation at a laptop', asset: ref(thumbId) };

  let nk = 9000; const newKey = () => 'k' + (nk++).toString(36);
  const idx = doc.body.findIndex(b => b._key === TABLE_KEY);
  const imgBlock = { _type: 'image', _key: newKey(), alt: 'Comparison of the best AI roleplay platforms for healthcare', asset: ref(inlineId) };
  if (idx >= 0) doc.body.splice(idx + 1, 0, imgBlock); else doc.body.push(imgBlock);

  doc.cta = 'demo'; // comparison article -> Book a demo (override compiler BOFU->trial)

  const res = await client.createOrReplace(doc);
  console.log('\\nDRAFT UPSERTED:', res._id);
  console.log('cover:', coverId, '| thumb:', thumbId, '| inline:', inlineId);
  console.log('body blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
