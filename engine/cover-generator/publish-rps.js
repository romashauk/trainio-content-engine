/* role-play-scenarios-healthcare (MOFU) DRAFT push:
   render 2 interactive fallbacks -> upload cover/thumb/inline + 2 fallbacks -> resolve both htmlEmbed fallbacks ->
   splice inline rehearsal image after the "How to run these..." H2 -> createOrReplace draft. cta=library. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/role-play-scenarios-healthcare');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'role-play-scenarios-healthcare';

// interactive fallback: source render HTML -> output PNG (must match htmlEmbed._fallbackFile)
const FALLBACKS = [
  ['scenario-framework-fallback.html', 'inline-1-framework.png'],
  ['scenario-explorer-fallback.html', 'inline-2-scenario-explorer.png'],
];
const INLINE_IMG = 'inline-3-rehearsal.png';
const INLINE_AFTER_H2 = 'How to run these so they don\'t feel awkward'; // straight apostrophe, matches compiled H2

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  const el = await page.$('#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

let _k = 2e4; const key = () => 'k' + (_k++).toString(36);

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
  const inlineId = await up(INLINE_IMG);
  const fbIds = {};
  for (const [, out] of FALLBACKS) fbIds[out] = await up(out);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'Two clinicians practicing a patient conversation in a role-play', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A healthcare worker mid-rehearsal', asset: ref(thumbId) };

  // resolve both htmlEmbed fallbacks
  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile && fbIds[b._fallbackFile]) {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'Interactive scenario graphic', asset: ref(fbIds[b._fallbackFile]) };
      b.height = b.height || 560; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallbacks resolved:', resolved, '/ 2');

  // splice inline rehearsal image right after the "How to run these..." H2
  const h2text = (b) => (b._type === 'block' && b.style === 'h2') ? (b.children || []).map(c => c.text).join('').trim() : null;
  const newBody = []; let inserted = false;
  for (const b of doc.body) {
    newBody.push(b);
    if (!inserted && h2text(b) === INLINE_AFTER_H2) {
      newBody.push({ _type: 'image', _key: key(), alt: 'A healthcare staff member rehearsing a patient conversation out loud before a shift', asset: ref(inlineId) });
      inserted = true;
    }
  }
  doc.body = newBody;
  console.log('inline rehearsal image spliced:', inserted);
  if (!inserted) { console.error('WARN: how-to-run H2 not matched — inline image NOT inserted'); }

  const res = await client.createOrReplace({ ...doc, _id: 'drafts.' + SLUG });
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
