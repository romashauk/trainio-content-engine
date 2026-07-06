/* Patch a LIVE published post's body+faqs from its freshly compiled 08-sanity.json,
   preserving cover/thumbnail/htmlEmbed fallback/relatedPosts/etc. Usage: node patch-live-body.js <slug> */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const slug = process.argv[2];
if (!slug) { console.error('USAGE: node patch-live-body.js <slug>'); process.exit(1); }

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles', slug);
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });

(async () => {
  const fresh = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const live = await client.getDocument(slug);
  if (!live) { console.error('NO LIVE DOC for', slug); process.exit(1); }

  // Preserve the already-uploaded htmlEmbed fallback image from the live doc.
  const liveEmb = (live.body || []).find(b => b._type === 'htmlEmbed');
  const freshEmb = (fresh.body || []).find(b => b._type === 'htmlEmbed');
  if (freshEmb) {
    if (liveEmb && liveEmb.fallbackImage) { freshEmb.fallbackImage = liveEmb.fallbackImage; freshEmb.height = liveEmb.height || freshEmb.height; }
    delete freshEmb._fallbackFile; delete freshEmb._fallbackAlt;
  }

  live.body = fresh.body;
  live.faqs = fresh.faqs;

  const res = await client.createOrReplace(live);
  const ext = JSON.stringify(fresh.body).match(/https?:\/\//g);
  console.log('PATCHED LIVE:', res._id, '| blocks:', live.body.length, '| faqs:', (live.faqs||[]).length, '| body external link occurrences:', ext ? ext.length : 0);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
