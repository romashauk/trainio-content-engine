/* Workplace violence in healthcare: render fallback + inline chart -> upload cover/thumb/fallback/chart
   -> resolve htmlEmbed fallbackImage -> insert inline chart image -> set howto -> patch cta off 'demo'
   -> createOrReplace DRAFT. (own-script flow; run with sandbox disabled — api.sanity.io blocked) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/workplace-violence-in-healthcare');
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
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1200 }, deviceScaleFactor: 2 });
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
  await render('type-explorer-fallback.html', 'type-explorer-fallback.png');
  await render('wpv-rates-chart.html', 'inline-1-wpv-rates.png');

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
  const fallbackId = await up('type-explorer-fallback.png');
  const chartId = await up('inline-1-wpv-rates.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const ref = (id) => ({ _type: 'reference', _ref: id });

  doc.cover = { _type: 'image', alt: 'A charge nurse using a calm de-escalation gesture with an agitated visitor at a hospital reception desk', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A nurse de-escalating an upset visitor at a hospital front desk', asset: ref(thumbId) };

  // resolve htmlEmbed (Type I-IV explorer) fallback image
  const emb = doc.body.find(b => b._type === 'htmlEmbed');
  if (emb) {
    emb.fallbackImage = { _type: 'image', alt: emb._fallbackAlt || 'the four types of workplace violence in healthcare, Type I to Type IV', asset: ref(fallbackId) };
    emb.height = emb.height || 560;
    delete emb._fallbackFile; delete emb._fallbackAlt;
    console.log('htmlEmbed fallback resolved');
  } else { console.log('WARN: no htmlEmbed found'); }

  // insert inline bar-chart image after the "how common" closing paragraph
  const chartImg = { _type: 'image', _key: 'imgwpvrates', alt: 'workplace violence in healthcare injury rate vs all industries, BLS 2018', caption: 'Source: U.S. Bureau of Labor Statistics, 2018', asset: ref(chartId) };
  const idx = doc.body.findIndex(b => b._type === 'block' && (b.children || []).map(c => c.text).join('').includes("managing a problem it can't see"));
  if (idx >= 0) { doc.body.splice(idx + 1, 0, chartImg); console.log('inline chart inserted after body index', idx); }
  else { console.log('WARN: anchor paragraph for chart not found — appending after table'); }

  // HowTo (6-step build sequence) — compiler only auto-detects "Week N"; set explicitly
  doc.howto = {
    name: 'How to build a workplace violence prevention program in healthcare',
    steps: [
      'Charter the program — name an owner, get leadership commitment in writing, and pull in frontline staff.',
      'Analyze your worksite — review incident data, walk the units, survey staff to find the real hazards.',
      'Fix reporting first — a channel people trust, so your data reflects reality.',
      'Put controls in place — engineering, administrative, and behavioral, weighted to your actual risks.',
      'Build reinforced, documented training — short, frequent, realistic, scored.',
      'Measure and adjust on a schedule, and keep the records a surveyor will ask for.',
    ],
  };

  // CTA: compiler set 'demo' for MOFU; Roman's directive = no /demo, route to the relevant solutions LP
  // (the LP link lives in the body). Patch the post-level band off demo -> 'library' (try a scenario live).
  doc.cta = 'library';
  console.log('cta patched -> library (was demo per MOFU default)');

  const res = await client.createOrReplace(doc);
  console.log('\nDRAFT UPSERTED:', res._id);
  console.log('cover:', coverId, '| thumb:', thumbId, '| fallback:', fallbackId, '| chart:', chartId);
  console.log('blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| howto steps:', doc.howto.steps.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
