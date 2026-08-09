/* Go-live: spikes-protocol (TOFU).
   1. draft -> live (_id 'spikes-protocol'), delete draft
   2. relatedPosts: this post -> 4 cluster siblings (real _ids resolved by slug)
   3. reciprocal: each sibling -> this post
   4. repoint role-play-scenarios-healthcare's outbound PubMed SPIKES link at our article (biggest single win) */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/spikes-protocol');
const SLUG = 'spikes-protocol';
const RELATED = [
  'role-play-scenarios-healthcare',
  'communication-in-healthcare',
  'therapeutic-communication',
  'conflict-resolution-in-healthcare',
];
const RPS = 'role-play-scenarios-healthcare';
const PUBMED = 'pubmed.ncbi.nlm.nih.gov/10964998';
const OURS = '/blog/spikes-protocol';

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });
let _k = 0; const key = () => 'sp' + Date.now().toString(36) + (_k++);
const ref = (id) => ({ _type: 'reference', _key: key(), _ref: id });

async function addRelated(targetId, addId) {
  const doc = await client.getDocument(targetId);
  if (!doc) { console.log('  ! no live doc', targetId); return; }
  const rp = Array.isArray(doc.relatedPosts) ? doc.relatedPosts.slice() : [];
  if (rp.some(r => r._ref === addId)) { console.log('  =', targetId, 'already links', addId); return; }
  rp.push(ref(addId));
  doc.relatedPosts = rp;
  await client.createOrReplace(doc);
  console.log('  +', targetId, '->', addId, '(relatedPosts now', rp.length + ')');
}

/* Swap the PubMed href on the SPIKES mention for our own article. Portable Text: link marks live in
   block.markDefs; the mark is referenced by key from the child span, so changing href in place keeps
   the anchor text intact. */
async function repointPubmed(docId) {
  const doc = await client.getDocument(docId);
  if (!doc) { console.log('  ! no live doc', docId); return; }
  let hits = 0;
  (doc.body || []).forEach(b => {
    (b.markDefs || []).forEach(md => {
      if (md._type === 'link' && typeof md.href === 'string' && md.href.includes(PUBMED)) {
        const anchor = (b.children || [])
          .filter(c => Array.isArray(c.marks) && c.marks.includes(md._key))
          .map(c => c.text).join('');
        md.href = OURS;
        hits++;
        console.log('  ~ repointed link — anchor:', JSON.stringify(anchor), '->', OURS);
      }
    });
  });
  if (!hits) { console.log('  ! no PubMed SPIKES link found in', docId, '— check manually'); return; }
  await client.createOrReplace(doc);
  console.log('  saved', docId, '| links repointed:', hits);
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

  console.log('\nreciprocal links (sibling -> spikes-protocol):');
  for (const id of relIds) await addRelated(id, SLUG);

  console.log('\nrepointing the PubMed SPIKES link in ' + RPS + ':');
  if (idBySlug[RPS]) await repointPubmed(idBySlug[RPS]);

  console.log('\nDONE — https://www.trainio.ai/blog/' + SLUG);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
