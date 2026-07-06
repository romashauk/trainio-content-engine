/* Re-publish the (fixed, expanded) PX hub to the LIVE doc, reusing already-uploaded assets (no re-upload). */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/how-to-improve-patient-experience');
const SLUG = 'how-to-improve-patient-experience';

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

const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));       // fresh body
const old = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.final.json'), 'utf8'));  // for asset ids
const coverId = old.cover.asset._ref, thumbId = old.thumbnail.asset._ref;
const inlineId = (old.body.find(b => b._type === 'image') || {}).asset._ref;
const ref = (id) => ({ _type: 'reference', _ref: id });

doc.cover = { _type: 'image', alt: old.cover.alt, asset: ref(coverId) };
doc.thumbnail = { _type: 'image', alt: old.thumbnail.alt, asset: ref(thumbId) };

// insert the levers infographic right after the 8 strategies (before "Common patient experience mistakes")
const txt = (b) => (b.children || []).map(c => c.text).join('');
let idx = doc.body.findIndex(b => b.style === 'h2' && txt(b).indexOf('Common patient experience mistakes') === 0);
if (idx < 0) idx = doc.body.findIndex(b => b.style === 'h2' && txt(b).indexOf('How to measure') === 0);
const imgBlock = { _type: 'image', _key: 'kimg1', alt: 'The levers that drive patient experience in healthcare', asset: ref(inlineId) };
if (idx >= 0) doc.body.splice(idx, 0, imgBlock); else doc.body.push(imgBlock);

doc._id = SLUG; delete doc._rev;
(async () => {
  const res = await client.createOrReplace(doc);
  console.log('REPUBLISHED (live):', res._id);
  console.log('blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| images:', doc.body.filter(b => b._type === 'image').length, '| cta:', doc.cta, '| table:', doc.body.filter(b => b._type === 'table').length);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('updated 08-sanity.final.json · assets reused (no re-upload)');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
