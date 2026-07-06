/* Publish the PX hub live + add reciprocal relatedPosts links (cluster -> PX hub). */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/how-to-improve-patient-experience');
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

const NEW = 'how-to-improve-patient-experience';
const TARGETS = [
  { id: 'HipUx4AkhoAVzOqaoIy23Q', name: 'communication-in-healthcare (hub)' },
  { id: 'lam0QrU1I74uWM1Y3m3SX3', name: 'de-escalation-techniques' },
  { id: 'lam0QrU1I74uWM1Y3m3Xhr', name: 'how-to-deal-with-angry-patients' },
  { id: 'conflict-resolution-in-healthcare', name: 'conflict-resolution' },
  { id: 'therapeutic-communication', name: 'therapeutic-communication' },
  { id: 'v2QPAS0EbzGFgyFjtWfPdJ', name: 'de-escalation-training (pillar)' },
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
      rp.push({ _type: 'reference', _ref: NEW, _key: 'relpx' + String(t.id).slice(-5) });
      await client.patch(t.id).set({ relatedPosts: rp }).commit();
      console.log('reciprocal added ->', t.name);
    } catch (e) { console.log('reciprocal FAIL', t.name, e.message); }
  }
  console.log('\\nDONE. Live at https://www.trainio.ai/blog/' + NEW);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
