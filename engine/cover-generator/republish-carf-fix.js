/* Re-push the (H3-fixed) CARF draft, reusing already-uploaded assets (no re-upload/re-render). */
const fs = require('fs');
const path = require('path');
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

const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));       // fresh body (H3s)
const old = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));  // asset ids
const ref = (id) => ({ _type: 'reference', _ref: id });
doc.cover = { _type: 'image', alt: old.cover.alt, asset: ref(old.cover.asset._ref) };
doc.thumbnail = { _type: 'image', alt: old.thumbnail.alt, asset: ref(old.thumbnail.asset._ref) };
const oldEmb = old.body.find(b => b._type === 'htmlEmbed');
const emb = doc.body.find(b => b._type === 'htmlEmbed');
if (emb && oldEmb && oldEmb.fallbackImage) {
  emb.fallbackImage = { _type: 'image', alt: oldEmb.fallbackImage.alt, asset: ref(oldEmb.fallbackImage.asset._ref) };
  emb.height = emb.height || 600; delete emb._fallbackFile; delete emb._fallbackAlt;
}
(async () => {
  const res = await client.createOrReplace(doc); // _id = drafts.carf-accreditation (still a draft)
  console.log('DRAFT RE-PUSHED:', res._id);
  console.log('h2:', doc.body.filter(b=>b.style==='h2').length, '| h3:', doc.body.filter(b=>b.style==='h3').length, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| embed+fallback:', !!(emb && emb.fallbackImage));
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('assets reused (no re-upload)');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
