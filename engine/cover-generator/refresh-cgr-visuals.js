/* caregiver-retention REFRESH (live post, already approved): recompile + swap visuals.
   - re-renders the 2 interactive fallback cards
   - uploads cover/thumbnail (dedupe by hash) + the 2 NEW infographics + fallbacks
   - resolves both htmlEmbed fallbackImages
   - splices each infographic AFTER a named anchor paragraph/heading
   - RETIRES the old inline-3-retention-signals infographic (superseded by the ring)
   - preserves live date / relatedPosts / seo, stamps updated=today, writes to the LIVE id
   Usage: node refresh-cgr-visuals.js */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/caregiver-retention');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'caregiver-retention';

const FALLBACKS = [
  ['cost-calculator-fallback.html', 'inline-1-cost-calculator.png'],
  ['quit-timeline-fallback.html', 'inline-2-quit-timeline.png'],
];
// each infographic: file + alt + the H2 heading text it should sit under (inserted after
// the first paragraph following that heading, matching the markdown marker position)
const FIGURES = [
  { file: 'inline-3-turnover-ring.png', afterH2: 'What Caregiver Turnover Actually Costs', paraStartsWith: 'The 2025 Activated Insights',
    alt: 'Three in four caregivers leave within the year — 75 percent median annual caregiver turnover in 2024, down from the 81.6 percent peak in 2018; 25 of every 100 caregivers are still on the team a year later; replacing one caregiver costs $2,600 to $5,000, and about 20 training hours a year tracks with better retention' },
  { file: 'inline-4-processed-vs-prepared.png', afterH3: 'Days 0–30: the ghost window',
    alt: 'The difference between being processed and being prepared — most agencies onboard with a paperwork packet, a policy video, one shadowed shift and proof of completion, while agencies that keep caregivers past day 30 rehearse the hard moments before day one, out loud, with a named buddy and check-ins at day 7, 30, 60 and 90' },
];

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  await (await page.$('#card')).screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

let _k = 4e4; const key = () => 'k' + (_k++).toString(36);
const txt = (b) => (b && b._type === 'block') ? (b.children || []).map(c => c.text).join('').trim() : '';

(async () => {
  for (const [src, out] of FALLBACKS) await render(src, out);

  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id); return a._id;
  };
  const ref = (id) => ({ _type: 'reference', _ref: id });

  const live = await client.getDocument(SLUG);
  if (!live) { console.error('NO LIVE DOC'); process.exit(1); }

  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const figIds = {};
  for (const f of FIGURES) figIds[f.file] = await up(f.file);
  const fbIds = {};
  for (const [, out] of FALLBACKS) fbIds[out] = await up(out);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc._id = SLUG;
  doc.cover = { _type: 'image', alt: (live.cover && live.cover.alt) || 'A home care aide sharing a warm conversation with an older client at a kitchen table', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: (live.thumbnail && live.thumbnail.alt) || 'A home care aide arriving at a client\'s front door', asset: ref(thumbId) };

  // htmlEmbed fallbacks
  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile && fbIds[b._fallbackFile]) {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'Interactive graphic', asset: ref(fbIds[b._fallbackFile]) };
      b.height = b.height || 560; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallbacks resolved:', resolved, '/', FALLBACKS.length);

  // splice figures
  for (const f of FIGURES) {
    const img = { _type: 'image', _key: key(), alt: f.alt, asset: ref(figIds[f.file]) };
    let at = -1;
    const headIdx = doc.body.findIndex(b => b.style === (f.afterH2 ? 'h2' : 'h3') && txt(b) === (f.afterH2 || f.afterH3));
    if (headIdx === -1) { console.error('WARN anchor heading not found for', f.file, '— skipped'); continue; }
    if (f.paraStartsWith) {
      const p = doc.body.findIndex((b, i) => i > headIdx && b.style === 'normal' && txt(b).startsWith(f.paraStartsWith));
      at = p === -1 ? headIdx + 1 : p + 1;
    } else {
      // after the heading's first following paragraph
      const p = doc.body.findIndex((b, i) => i > headIdx && b.style === 'normal');
      at = p === -1 ? headIdx + 1 : p + 1;
    }
    doc.body.splice(at, 0, img);
    console.log('spliced', f.file, 'at index', at);
  }

  // preserve live metadata; retire the old figure by simply not carrying it over
  doc.date = live.date;
  doc.updated = new Date().toISOString().slice(0, 10);
  if (live.relatedPosts) doc.relatedPosts = live.relatedPosts;
  if (live.seo) doc.seo = live.seo;

  const res = await client.createOrReplace(doc);
  const imgs = doc.body.filter(b => b._type === 'image');
  console.log('\nUPDATED LIVE:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| inline images:', imgs.length);
  console.log('title:', doc.title);
  console.log('date kept:', doc.date, '| updated:', doc.updated, '| relatedPosts:', (doc.relatedPosts || []).length);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
