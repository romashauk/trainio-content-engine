/* Live cleanup A (Roman go 2026-07-02):
   1) publish fixed NCA draft over the flawed live doc + delete draft
   2) NCA reciprocal links (safe-append, no dupes)
   3) remove 5 unambiguous table-adjacent htmlEmbeds (one render per content unit)
   4) print html snippets of the 3 ambiguous embeds for classification (no change yet) */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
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

(async () => {
  // 1) Publish the corrected NCA draft over the live doc
  const draft = await client.getDocument('drafts.nursing-competency-assessment');
  if (!draft) throw new Error('NCA draft missing');
  const pub = { ...draft, _id: 'nursing-competency-assessment' };
  delete pub._rev;
  await client.createOrReplace(pub);
  await client.delete('drafts.nursing-competency-assessment');
  console.log('NCA: corrected version PUBLISHED live, draft deleted. blocks:', pub.body.length,
    '| embeds:', pub.body.filter(b => b._type === 'htmlEmbed').length);

  // 2) Reciprocal links -> nursing-competency-assessment
  const siblings = ['nurse-onboarding', 'joint-commission-survey-readiness', 'carf-accreditation', 'v2QPAS0EbzGFgyFjtWfPdJ'];
  for (const id of siblings) {
    const doc = await client.fetch('*[_id==$id][0]{_id, "refs": relatedPosts[]._ref}', { id });
    if (!doc) { console.log('WARN sibling missing:', id); continue; }
    if ((doc.refs || []).includes('nursing-competency-assessment')) { console.log('reciprocal already set:', id); continue; }
    await client.patch(id)
      .setIfMissing({ relatedPosts: [] })
      .append('relatedPosts', [{ _type: 'reference', _ref: 'nursing-competency-assessment', _key: 'rp-nca-' + id.slice(0, 6) }])
      .commit();
    console.log('reciprocal appended:', id, '-> nursing-competency-assessment');
  }

  // 3) Remove unambiguous table-adjacent embeds
  const removals = [
    ['workplace-violence-in-healthcare', 'km', 'Type I-IV explorer (table + H3s carry it)'],
    ['how-to-improve-hcahps-scores', 'k1j', 'domains explorer (12-row domains table adjacent)'],
    ['active-listening-in-healthcare', 'k1c', 'techniques explorer (7-row table + 6 H3s carry it)'],
    ['conflict-resolution-in-healthcare', 'k2m', 'styles explorer (6-row styles table adjacent)'],
    ['joint-commission-survey-readiness', 'k1u', 'readiness explorer (6-row checklist table + H3s adjacent)'],
  ];
  for (const [id, key, why] of removals) {
    await client.patch(id).unset([`body[_key=="${key}"]`]).commit();
    console.log('embed removed:', id, `(${key})`, '—', why);
  }

  // 4) Ambiguous embeds — print snippets, change nothing
  for (const [id, key] of [['carf-accreditation', 'k2g'], ['therapeutic-communication', 'k34'], ['patient-experience-vs-patient-satisfaction', 'k1i']]) {
    const html = await client.fetch(`*[_id==$id][0].body[_key=="${key}"][0].html`, { id });
    console.log('\n--- ' + id + ' (' + key + ') snippet:\n' + (html || '').replace(/\s+/g, ' ').slice(0, 500));
  }
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
