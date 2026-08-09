/* Go-live: dental-case-acceptance. Publish draft -> live + reciprocal relatedPosts under the <=4 rule. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/dental-case-acceptance');
const SLUG = 'dental-case-acceptance';
const RELATED = ['role-play-scenarios-healthcare', 'healthcare-customer-service-training', 'how-to-deal-with-angry-patients'];
const RECIP = {
  'healthcare-customer-service-training': { mode: 'append' },
  'how-to-deal-with-angry-patients': { mode: 'append' },
  // role-play-scenarios-healthcare: already at 4 strong entries — deliberately skipped (<=4 rule)
};

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });
let _k = 0; const key = () => 'rp' + Date.now().toString(36) + (_k++);
const ref = (id) => ({ _type: 'reference', _key: key(), _ref: id });

(async () => {
  const rows = await client.fetch(`*[_type=="post" && !(_id in path("drafts.**"))]{ _id, "slug": slug.current }`);
  const idBySlug = {}; rows.forEach(r => { idBySlug[r.slug] = r._id; });
  const relIds = RELATED.map(s => idBySlug[s]).filter(Boolean);
  console.log('resolved related:', RELATED.map(s => s + '=' + (idBySlug[s] || 'MISSING')).join(', '));

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));
  doc._id = SLUG;
  doc.relatedPosts = relIds.map(id => ref(id));
  const res = await client.createOrReplace(doc);
  console.log('PUBLISHED LIVE:', res._id, '| relatedPosts:', doc.relatedPosts.length, '| cta:', doc.cta);
  await client.delete('drafts.' + SLUG).then(() => console.log('deleted drafts.' + SLUG)).catch(e => console.log('draft delete:', e.message));

  console.log('reciprocal links (<=4 rule):');
  const myId = idBySlug[SLUG] || SLUG;
  for (const [slug, plan] of Object.entries(RECIP)) {
    const tid = idBySlug[slug]; if (!tid) { console.log('  !', slug, 'MISSING'); continue; }
    const t = await client.getDocument(tid);
    let rp = Array.isArray(t.relatedPosts) ? t.relatedPosts.slice() : [];
    if (rp.some(r => r._ref === myId || r._ref === SLUG)) { console.log('  =', slug, 'already links', SLUG); continue; }
    if (rp.length >= 4) { console.log('  !', slug, 'at 4 — skipping (cap)'); continue; }
    rp.push(ref(myId));
    await client.patch(tid).set({ relatedPosts: rp }).commit();
    console.log('  +', slug, '-> ' + SLUG, '(now', rp.length + ')');
  }

  console.log('\nDONE. live: https://www.trainio.ai/blog/' + SLUG);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
