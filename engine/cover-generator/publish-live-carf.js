/* Publish CARF live + reciprocal links + verify the interactive renders live (JS executed). */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/carf-accreditation');
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'n2w2n2d7',
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false,
});

const NEW = 'carf-accreditation';
const TARGETS = [
  { id: 'v2QPAS0EbzGFgyFjtWfPdJ', name: 'de-escalation-training (pillar)' },
  { id: 'lam0QrU1I74uWM1Y3m3SX3', name: 'de-escalation-techniques' },
  { id: 'conflict-resolution-in-healthcare', name: 'conflict-resolution' },
  { id: 'how-to-improve-patient-experience', name: 'patient-experience hub' },
];

(async () => {
  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));
  doc._id = NEW; delete doc._rev;
  const pub = await client.createOrReplace(doc);
  console.log('PUBLISHED:', pub._id);
  try { await client.delete('drafts.' + NEW); console.log('draft deleted'); }
  catch (e) { console.log('draft delete note:', e.message); }

  for (const t of TARGETS) {
    try {
      const cur = await client.getDocument(t.id);
      if (!cur) { console.log('MISSING:', t.id); continue; }
      const rp = (cur.relatedPosts || []).slice();
      if (rp.some(r => r._ref === NEW)) { console.log('already linked:', t.name); continue; }
      rp.push({ _type: 'reference', _ref: NEW, _key: 'relcarf' + String(t.id).slice(-5) });
      await client.patch(t.id).set({ relatedPosts: rp }).commit();
      console.log('reciprocal added ->', t.name);
    } catch (e) { console.log('reciprocal FAIL', t.name, e.message); }
  }

  // verify the interactive renders live (give ISR a moment, then JS-execute)
  console.log('\\nwaiting ~25s for ISR rebuild, then checking the live interactive...');
  await new Promise(r => setTimeout(r, 25000));
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newContext().then(c => c.newPage());
  try {
    await page.goto('https://www.trainio.ai/blog/' + NEW + '?v=' + 'chk1', { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => {
      const el = document.querySelector('#cpx');
      const steps = document.querySelectorAll('#cpx .step');
      const body = document.body.innerText || '';
      return { cpxInDom: !!el, stepButtons: steps.length, hasPhaseLabel: body.includes('Step 1 · Get started') };
    });
    console.log('EMBED CHECK (live):', JSON.stringify(r));
    console.log(r.cpxInDom && r.stepButtons > 0 ? '=> INTERACTIVE RENDERS ✅' : '=> interactive not detected yet (ISR lag or still not rendering) ⚠️');
  } catch (e) { console.log('live check note:', e.message); }
  await browser.close();
  console.log('\\nLive at https://www.trainio.ai/blog/' + NEW);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
