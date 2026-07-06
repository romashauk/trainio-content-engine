/* Nursing competency assessment: render fallback + 2 inline infographics -> upload cover/thumb/fallback/images
   -> resolve htmlEmbed fallbackImage -> insert inline images -> set howto -> patch cta off 'demo'
   -> createOrReplace DRAFT. (own-script flow; run with sandbox disabled — api.sanity.io blocked) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/nursing-competency-assessment');
const ASSETS = path.join(ART, 'assets');
const RENDER = path.join(ART, 'render');

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

async function render(htmlFile, outFile, width) {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: width || 1100, height: 1400 }, deviceScaleFactor: 2 });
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
  // method-picker interactive REMOVED 2026-07-02 (duplicated the matrix table — Roman; one render per content unit)
  await render('cycle-diagram.html', 'inline-1-cycle.png', 1000);
  await render('checklist-row.html', 'inline-2-checklist.png', 1000);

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
  const cycleId = await up('inline-1-cycle.png');
  const checklistId = await up('inline-2-checklist.png');

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const ref = (id) => ({ _type: 'reference', _ref: id });

  doc.cover = { _type: 'image', alt: 'A nurse educator with a competency checklist observing a nurse complete a skills return demonstration', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'Nurse educator verifying a nursing competency with a checklist during a skills demonstration', asset: ref(thumbId) };

  if (doc.body.some(b => b._type === 'htmlEmbed')) { console.error('UNEXPECTED htmlEmbed in body — marker should be gone'); process.exit(1); }

  const findIdx = (needle) => doc.body.findIndex(b => b._type === 'block' && (b.children || []).map(c => c.text).join('').includes(needle));

  const cycleImg = { _type: 'image', _key: 'imgnca1cycle', alt: 'nursing competency assessment cycle — initial, annual, and event-triggered entry points', asset: ref(cycleId) };
  let i1 = findIdx('the ones that get surprised');
  if (i1 >= 0) { doc.body.splice(i1 + 1, 0, cycleImg); console.log('cycle diagram inserted after body index', i1); }
  else { console.log('WARN: cycle anchor not found'); }

  const checklistImg = { _type: 'image', _key: 'imgnca2checklist', alt: 'nursing competency checklist template with observable criteria, method, assessor, and evidence columns', asset: ref(checklistId) };
  let i2 = findIdx('retrieve any nurse’s record in minutes');
  if (i2 < 0) i2 = findIdx("retrieve any nurse's record in minutes");
  if (i2 >= 0) { doc.body.splice(i2 + 1, 0, checklistImg); console.log('checklist image inserted after body index', i2); }
  else { console.log('WARN: checklist anchor not found'); }

  doc.howto = {
    name: 'What to do when a nurse does not pass a competency assessment',
    steps: [
      'Name the gap specifically — which criterion, in which competency, under which conditions.',
      'Re-educate against that gap only — targeted practice or coaching, not a repeat of the full course.',
      'Re-verify with a different or stronger method than the one that failed.',
      'Restrict scope until re-verification if the competency is safety-critical, and document the decision.',
    ],
  };

  // CTA: compiler defaults MOFU -> 'demo'; Roman's directive routes conversion to the solutions LP (in body).
  // Patch the post-level band to 'library' (try a scenario live) per WPV precedent.
  doc.cta = 'library';
  console.log('cta patched -> library (was demo per MOFU default)');

  const res = await client.createOrReplace(doc);
  console.log('\nDRAFT UPSERTED:', res._id);
  console.log('cover:', coverId, '| thumb:', thumbId, '| cycle:', cycleId, '| checklist:', checklistId);
  console.log('blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| howto steps:', doc.howto.steps.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
