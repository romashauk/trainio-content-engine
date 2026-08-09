/* Healthcare training software (BOFU comparison): render fallback -> upload cover/thumb/fallback + 6 framed competitor screenshots ->
   resolve htmlEmbed fallback -> splice each screenshot as an inline image AFTER its tool's H3 -> createOrReplace draft. cta=library. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/healthcare-training-software');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');

// tool H3 text -> framed screenshot file (in assets/)
const SHOTS = [
  ['Relias', 'relias.webp'], ['HealthStream', 'healthstream.webp'], ['MedTrainer', 'medtrainer.webp'],
  ['CareAcademy', 'careacademy.webp'], ['MedBridge', 'medbridge.webp'], ['Trainio', 'trainio.webp'],
];

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  const el = await page.$('#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

let _k = 1e4; const key = () => 'k' + (_k++).toString(36);

(async () => {
  await render('hts-categories-fallback.html', 'inline-1-hts-categories.png');

  const client = createClient({
    projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token, useCdn: false,
  });
  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id); return a._id;
  };
  const ref = (id) => ({ _type: 'reference', _ref: id });

  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const shotIds = {};
  for (const [name, file] of SHOTS) shotIds[name] = await up(file);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'A healthcare training leader comparing software options on a laptop', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A healthcare administrator reviewing training-software options', asset: ref(thumbId) };

  // htmlEmbed fallback
  const emb = doc.body.find(b => b._type === 'htmlEmbed');
  if (emb) {
    const fid = await up('inline-1-hts-categories.png');
    emb.fallbackImage = { _type: 'image', alt: emb._fallbackAlt || 'The three types of healthcare training software', asset: ref(fid) };
    emb.height = emb.height || 560; delete emb._fallbackFile; delete emb._fallbackAlt;
    console.log('htmlEmbed fallback resolved');
  }

  // splice each competitor screenshot as an inline image right after its tool H3
  const h3text = (b) => (b._type === 'block' && b.style === 'h3') ? (b.children || []).map(c => c.text).join('').trim() : null;
  const newBody = []; let inserted = 0;
  for (const b of doc.body) {
    newBody.push(b);
    const t = h3text(b);
    if (t && shotIds[t]) {
      newBody.push({ _type: 'image', _key: key(), alt: t + ' homepage', asset: ref(shotIds[t]) });
      inserted++;
    }
  }
  doc.body = newBody;
  console.log('screenshots spliced:', inserted, '/', SHOTS.length);

  const res = await client.createOrReplace(doc);
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
