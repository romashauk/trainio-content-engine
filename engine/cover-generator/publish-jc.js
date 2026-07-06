/* Joint Commission survey readiness: render fallback -> upload cover/thumb/fallback -> resolve htmlEmbed fallbackImage -> createOrReplace draft. cta=demo from compile. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/joint-commission-survey-readiness');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1100 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(RENDER, htmlFile), { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  const el = await page.$('#card');
  await el.screenshot({ path: path.join(ASSETS, outFile), type: 'png' });
  await browser.close();
  console.log('rendered', outFile);
}

(async () => {
  await render('survey-readiness-fallback.html', 'inline-1-survey-readiness.png');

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
  const fallbackId = await up('inline-1-survey-readiness.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const ref = (id) => ({ _type: 'reference', _ref: id });
  doc.cover = { _type: 'image', alt: 'A hospital quality leader and a nurse reviewing together on a hospital unit', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A healthcare quality leader reviewing a checklist on a hospital unit', asset: ref(thumbId) };

  const emb = doc.body.find(b => b._type === 'htmlEmbed');
  if (emb) {
    emb.fallbackImage = { _type: 'image', alt: emb._fallbackAlt || 'The five Joint Commission survey readiness areas', asset: ref(fallbackId) };
    emb.height = emb.height || 560;
    delete emb._fallbackFile; delete emb._fallbackAlt;
    console.log('htmlEmbed fallback resolved');
  } else { console.log('WARN: no htmlEmbed found'); }

  const res = await client.createOrReplace(doc);
  console.log('\nDRAFT UPSERTED:', res._id);
  console.log('cover:', coverId, '| thumb:', thumbId, '| fallback:', fallbackId);
  console.log('blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
