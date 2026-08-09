/* patient-reviews (MOFU) DRAFT push:
   render widget fallback -> upload cover/thumb/inline/fallback -> resolve htmlEmbed fallback ->
   splice inline photo (before the Ask H2's image position: the article carries an [IMAGE] marker
   AFTER the templates H3 — we anchor before the Respond H2) -> createOrReplace drafts.patient-reviews. cta=library. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/patient-reviews');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'patient-reviews';

const FALLBACKS = [['review-response-builder-fallback.html', 'review-response-builder-fallback.png']];
const INLINE_PHOTO = 'inline-1-ask.png';
const PHOTO_BEFORE_H2 = 'How to respond to negative patient reviews without a HIPAA violation';

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1400 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(600);
  const el = await page.$('#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

let _k = 5e4; const key = () => 'k' + (_k++).toString(36);

(async () => {
  for (const [src, out] of FALLBACKS) await render(src, out);

  const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token, useCdn: false });
  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id); return a._id;
  };
  const ref = (id) => ({ _type: 'reference', _ref: id });

  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const photoId = await up(INLINE_PHOTO);
  const fbId = await up('review-response-builder-fallback.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'A front-desk coordinator asking a patient for a review at checkout', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A phone passed across a medical front-desk counter', asset: ref(thumbId) };

  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile === 'review-response-builder-fallback.png') {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'HIPAA-safe reply templates for four review situations', asset: ref(fbId) };
      b.height = b.height || 640; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallback resolved:', resolved, '/ 1');
  if (resolved !== 1) { console.error('ERR: fallback NOT resolved'); process.exit(1); }

  const h2text = (b) => (b._type === 'block' && b.style === 'h2') ? (b.children || []).map(c => c.text).join('').trim() : null;
  const newBody = []; let p1 = false;
  for (const b of doc.body) {
    if (!p1 && h2text(b) === PHOTO_BEFORE_H2) {
      newBody.push({ _type: 'image', _key: key(), alt: 'A front-desk coordinator helping a patient open the review link on his phone', asset: ref(photoId) });
      p1 = true;
    }
    newBody.push(b);
  }
  doc.body = newBody;
  console.log('inline photo spliced:', p1);
  if (!p1) { console.error('ERR: H2 anchor not matched — aborting'); process.exit(1); }

  const res = await client.createOrReplace({ ...doc, _id: 'drafts.' + SLUG });
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
