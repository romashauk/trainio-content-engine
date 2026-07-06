/* Publish the conflict-resolution draft live + add reciprocal relatedPosts links from the cluster. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/conflict-resolution-in-healthcare');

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

const NEW = 'conflict-resolution-in-healthcare';
// published _ids of the cluster (from prior raw query) that should link TO the new page
const TARGETS = [
  { id: 'HipUx4AkhoAVzOqaoIy23Q', name: 'communication-in-healthcare (hub)' },
  { id: 'lam0QrU1I74uWM1Y3m3SX3', name: 'de-escalation-techniques-healthcare' },
  { id: 'v2QPAS0EbzGFgyFjtWfPdJ', name: 'de-escalation-training-healthcare-workers' },
  { id: 'lam0QrU1I74uWM1Y3m3Xhr', name: 'how-to-deal-with-angry-patients' },
  { id: 'therapeutic-communication', name: 'therapeutic-communication' },
];

(async () => {
  // 1. publish: create published doc from the final patched JSON, then delete the draft
  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));
  doc._id = NEW; // strip drafts.
  delete doc._rev;
  const pub = await client.createOrReplace(doc);
  console.log('PUBLISHED:', pub._id);
  try { await client.delete('drafts.' + NEW); console.log('draft deleted'); }
  catch (e) { console.log('draft delete note:', e.message); }

  // 2. reciprocal links via relatedPosts (safe append, preserves existing)
  for (const t of TARGETS) {
    try {
      const cur = await client.getDocument(t.id);
      if (!cur) { console.log('MISSING target:', t.id, t.name); continue; }
      const rp = (cur.relatedPosts || []).slice();
      if (rp.some(r => r._ref === NEW)) { console.log('already linked:', t.name); continue; }
      rp.push({ _type: 'reference', _ref: NEW, _key: 'relcrh' + String(t.id).slice(-5) });
      await client.patch(t.id).set({ relatedPosts: rp }).commit();
      console.log('reciprocal added ->', t.name, '(now', rp.length, 'related)');
    } catch (e) { console.log('reciprocal FAILED for', t.name, ':', e.message); }
  }
  console.log('\\nDONE. Live at https://www.trainio.ai/blog/' + NEW);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
