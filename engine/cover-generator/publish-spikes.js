/* spikes-protocol (TOFU) DRAFT push:
   render self-test fallback -> upload cover/thumb/2 photos/fallback -> resolve htmlEmbed fallback ->
   splice photo 1 (before the six-steps H2) and photo 2 (before the training H2) -> createOrReplace draft. cta=library.
   NOTE (2026-07-14): the six-step explorer + breakdown infographic were REMOVED — both duplicated the
   H3 prose (aeo.md rule 12). The only interactive is now the self-test, whose content exists nowhere else. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/spikes-protocol');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'spikes-protocol';

const FALLBACKS = [['spikes-self-test-fallback.html', 'spikes-self-test-fallback.png']];

const PHOTO_1 = 'inline-1-setting.png';
const PHOTO_2 = 'inline-2-telehealth.png';
const P1_BEFORE_H2 = 'The six steps of SPIKES — and what to say at each one';
const P2_BEFORE_H2 = 'How to train a team on SPIKES without practicing on real families';

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1300 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(600);
  const el = await page.$('#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

let _k = 4e4; const key = () => 'k' + (_k++).toString(36);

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
  const p1Id = await up(PHOTO_1);
  const p2Id = await up(PHOTO_2);
  const fbId = await up('spikes-self-test-fallback.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'A clinician delivering serious news to a patient and family member', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A clinician and patient sitting together after difficult news', asset: ref(thumbId) };

  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile === 'spikes-self-test-fallback.png') {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'A self-test: six conversation snippets, each missing one step of SPIKES', asset: ref(fbId) };
      b.height = b.height || 620; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallback resolved:', resolved, '/ 1');
  if (resolved !== 1) { console.error('ERR: interactive fallback NOT resolved'); process.exit(1); }

  const h2text = (b) => (b._type === 'block' && b.style === 'h2') ? (b.children || []).map(c => c.text).join('').trim() : null;
  const newBody = []; let p1 = false, p2 = false;
  for (const b of doc.body) {
    const h = h2text(b);
    if (!p1 && h === P1_BEFORE_H2) {
      newBody.push({ _type: 'image', _key: key(), alt: 'A nurse practitioner sitting down at eye level with an older patient before a difficult conversation', asset: ref(p1Id) });
      p1 = true;
    }
    if (!p2 && h === P2_BEFORE_H2) {
      newBody.push({ _type: 'image', _key: key(), alt: 'A clinician delivering bad news over a video call, where the nonverbal cues of the empathy step are lost', asset: ref(p2Id) });
      p2 = true;
    }
    newBody.push(b);
  }
  doc.body = newBody;
  console.log('photo 1 spliced:', p1, '| photo 2 spliced:', p2);
  if (!p1 || !p2) { console.error('ERR: an H2 anchor did not match — aborting'); process.exit(1); }

  const res = await client.createOrReplace({ ...doc, _id: 'drafts.' + SLUG });
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
