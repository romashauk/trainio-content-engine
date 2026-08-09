/* Go-live: role-play-scenarios-healthcare (MOFU). Publish draft -> live + wire reciprocal relatedPosts
   with the 3 cluster posts it links to (ai-roleplay, de-escalation pillar, angry-patients). Targets fetched by real _id. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/role-play-scenarios-healthcare');
const SLUG = 'role-play-scenarios-healthcare';
const RELATED = ['ai-roleplay-training-healthcare', 'de-escalation-training-healthcare-workers', 'how-to-deal-with-angry-patients'];

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });
let _k = 0; const key = () => 'rp' + Date.now().toString(36) + (_k++);
const ref = (id) => ({ _type: 'reference', _key: key(), _ref: id });

async function addRelated(targetId, addId) {
  const doc = await client.getDocument(targetId);
  if (!doc) { console.log('  ! no live doc', targetId); return; }
  const rp = Array.isArray(doc.relatedPosts) ? doc.relatedPosts.slice() : [];
  if (rp.some(r => r._ref === addId)) { console.log('  =', targetId, 'already links', addId); return; }
  rp.push(ref(addId));
  doc.relatedPosts = rp;
  await client.createOrReplace(doc);
  console.log('  +', targetId, '-> ' + addId, '(relatedPosts now', rp.length + ')');
}

(async () => {
  const rows = await client.fetch(`*[_type=="post" && slug.current in $s]{ _id, "slug": slug.current }`, { s: RELATED });
  const idBySlug = {}; rows.forEach(r => { idBySlug[r.slug] = r._id; });
  const relIds = RELATED.map(s => idBySlug[s]).filter(Boolean);
  console.log('resolved related:', RELATED.map(s => s + '=' + (idBySlug[s] || 'MISSING')).join(', '));

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));
  doc._id = SLUG; // strip drafts.
  doc.relatedPosts = relIds.map(id => ref(id)); // this post -> the 3 cluster posts (real _ids)
  const res = await client.createOrReplace(doc);
  console.log('PUBLISHED LIVE:', res._id, '| relatedPosts:', doc.relatedPosts.length, '| cta:', doc.cta);
  await client.delete('drafts.' + SLUG).then(() => console.log('deleted drafts.' + SLUG)).catch(e => console.log('draft delete:', e.message));

  console.log('reciprocal links (cluster post -> this article):');
  for (const id of relIds) await addRelated(id, SLUG);

  console.log('\nDONE. live: https://www.trainio.ai/blog/' + SLUG);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
