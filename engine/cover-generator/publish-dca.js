/* dental-case-acceptance (MOFU) DRAFT push: render 2 interactive fallbacks -> upload cover/thumb/infographic + fallbacks ->
   resolve both htmlEmbed fallbacks -> splice infographic BEFORE the "How to Measure It" H2 -> createOrReplace draft. cta=library. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/dental-case-acceptance');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');
const SLUG = 'dental-case-acceptance';

const FALLBACKS = [
  ['acceptance-calculator-fallback.html', 'inline-1-acceptance-calculator.png'],
  ['three-conversations-fallback.html', 'inline-2-three-conversations.png'],
];
const INFOGRAPHIC = 'inline-3-acceptance-signals.png';
const INSERT_BEFORE_H2 = 'How to Track It Without Lying to Yourself';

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

let _k = 3e4; const key = () => 'k' + (_k++).toString(36);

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
  const infoId = await up(INFOGRAPHIC);
  const fbIds = {};
  for (const [, out] of FALLBACKS) fbIds[out] = await up(out);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'A dentist reviewing an intraoral image with a patient chairside during a treatment discussion', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A home care aide arriving at a client\'s front door', asset: ref(thumbId) };

  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile && fbIds[b._fallbackFile]) {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'Interactive graphic', asset: ref(fbIds[b._fallbackFile]) };
      b.height = b.height || 560; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallbacks resolved:', resolved, '/ 2');

  const h2text = (b) => (b._type === 'block' && b.style === 'h2') ? (b.children || []).map(c => c.text).join('').trim() : null;
  const newBody = []; let inserted = false;
  for (const b of doc.body) {
    if (!inserted && h2text(b) === INSERT_BEFORE_H2) {
      newBody.push({ _type: 'image', _key: key(), alt: 'The dental case acceptance numbers that matter — 45% average, 70–80% top performers, lower by dollar value, 1 in 4 delay over cost — and the worked example: cases dying at the front desk signal a money-talk gap; rehearse the payment conversation', asset: ref(infoId) });
      inserted = true;
    }
    newBody.push(b);
  }
  doc.body = newBody;
  console.log('infographic spliced before "' + INSERT_BEFORE_H2 + '":', inserted);
  if (!inserted) console.error('WARN: target H2 not matched — infographic NOT inserted');

  const res = await client.createOrReplace({ ...doc, _id: 'drafts.' + SLUG });
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
