/* Go-live: how-to-get-home-care-clients (MOFU). RUN ONLY ON ROMAN'S GO.
   1. draft -> live (_id 'how-to-get-home-care-clients'), delete draft
   2. relatedPosts: this post -> 3 cluster siblings (real _ids resolved by slug)
   3. reciprocal: each sibling -> this post
   AFTER this: add the embed line in the front-end repo
   (lib/blog/practice-scenarios.ts: "how-to-get-home-care-clients" ->
   "Take a distressed call about a sick relative") + commit. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/how-to-get-home-care-clients');
const SLUG = 'how-to-get-home-care-clients';
const RELATED = [
  'caregiver-retention',
  'role-play-scenarios-healthcare',
  'healthcare-customer-service-training',
];

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });
let _k = 0; const key = () => 'hc' + Date.now().toString(36) + (_k++);
const ref = (id) => ({ _type: 'reference', _key: key(), _ref: id });

async function addRelated(targetId, addId) {
  const doc = await client.getDocument(targetId);
  if (!doc) { console.log('  ! no live doc', targetId); return; }
  const rp = Array.isArray(doc.relatedPosts) ? doc.relatedPosts.slice() : [];
  if (rp.some(r => r._ref === addId)) { console.log('  =', targetId, 'already links', addId); return; }
  if (rp.length >= 4) { console.log('  ! ', targetId, 'has', rp.length, 'relatedPosts — replace-don\'t-grow: SKIPPING auto-append, decide manually'); return; }
  rp.push(ref(addId));
  doc.relatedPosts = rp;
  await client.createOrReplace(doc);
  console.log('  +', targetId, '->', addId, '(relatedPosts now', rp.length + ')');
}

(async () => {
  const rows = await client.fetch(`*[_type=="post" && slug.current in $s]{ _id, "slug": slug.current }`, { s: RELATED });
  const idBySlug = {}; rows.forEach(r => { idBySlug[r.slug] = r._id; });
  console.log('resolved:', RELATED.map(s => s + '=' + (idBySlug[s] || 'MISSING')).join(', '));
  const relIds = RELATED.map(s => idBySlug[s]).filter(Boolean);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));
  doc._id = SLUG;
  doc.relatedPosts = relIds.map(id => ref(id));
  const res = await client.createOrReplace(doc);
  console.log('\nPUBLISHED LIVE:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| relatedPosts:', doc.relatedPosts.length, '| cta:', doc.cta);
  await client.delete('drafts.' + SLUG).then(() => console.log('deleted drafts.' + SLUG)).catch(e => console.log('draft delete:', e.message));

  console.log('\nreciprocal links (sibling -> this post):');
  for (const id of relIds) await addRelated(id, SLUG);

  console.log('\nDONE — https://www.trainio.ai/blog/' + SLUG);
  console.log('NEXT: front-end embed line + build-blog-index.js refresh');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
