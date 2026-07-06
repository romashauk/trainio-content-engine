/* Self-contained publish: render infographics -> upload 4 assets -> patch 08-sanity.json -> createOrReplace draft.
   Run from this dir (has playwright + @sanity/client in node_modules). */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/conflict-resolution-in-healthcare');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');

// ---- env ----
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'n2w2n2d7';
const dataset = env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN in .env.local'); process.exit(1); }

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
  // 1. render the two infographics
  await render('types-sources.html', 'inline-1-types-sources.png');
  await render('styles-fallback.html', 'inline-2-styles.png');

  // 2. sanity client
  const client = createClient({ projectId, dataset, apiVersion: '2024-10-01', token, useCdn: false });
  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id);
    return a._id;
  };
  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const inline1Id = await up('inline-1-types-sources.png');
  const inline2Id = await up('inline-2-styles.png');

  // 3. patch doc
  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const imgRef = (id) => ({ _type: 'reference', _ref: id });
  doc.cover = { _type: 'image', alt: 'Two clinicians working through a disagreement at a hospital nursing station', asset: imgRef(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'Two healthcare workers in a respectful conversation at a nursing station', asset: imgRef(thumbId) };

  // insert inline infographic after k23 (end of types/sources section)
  let nk = 9000;
  const newKey = () => 'k' + (nk++).toString(36);
  const idx = doc.body.findIndex(b => b._key === 'k23');
  const imgBlock = { _type: 'image', _key: newKey(), alt: 'Types and sources of conflict in healthcare', asset: imgRef(inline1Id) };
  if (idx >= 0) doc.body.splice(idx + 1, 0, imgBlock); else doc.body.push(imgBlock);

  // resolve htmlEmbed fallbackImage (k2m) and clean temp fields
  const emb = doc.body.find(b => b._type === 'htmlEmbed');
  if (emb) {
    emb.fallbackImage = { _type: 'image', alt: emb._fallbackAlt || 'The five conflict resolution styles and when to use each', asset: imgRef(inline2Id) };
    emb.height = emb.height || 560;
    delete emb._fallbackFile; delete emb._fallbackAlt;
  }

  // cta -> trial (override TOFU default per annotations + buyer-intent steer)
  doc.cta = 'trial';

  // howto (compiler can't auto-detect non-"Week" steps)
  doc.howto = {
    name: 'How to resolve a conflict on a healthcare team',
    steps: [
      'Make it safe and pick a private moment — never in front of patients; de-escalate first if emotions are high.',
      'Name the real issue, not the person — use the DESC script: Describe, Express, Suggest, Consequences.',
      'Listen to understand — let the other person explain, then restate what you heard before responding.',
      'Anchor on the shared goal — the patient’s outcome; move from positions to interests.',
      'Build the solution together — agree on who does what, by when.',
      'Close the loop — confirm, document if needed, follow up, and escalate appropriately if it can’t be resolved peer-to-peer.'
    ]
  };

  // 4. createOrReplace draft
  const res = await client.createOrReplace(doc);
  console.log('\\nDRAFT UPSERTED:', res._id);
  console.log('cover:', coverId, '| thumb:', thumbId);
  console.log('inline infographic:', inline1Id, '| embed fallback:', inline2Id);
  console.log('body blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| howto steps:', doc.howto.steps.length, '| cta:', doc.cta);

  // save the final patched doc for the record
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
