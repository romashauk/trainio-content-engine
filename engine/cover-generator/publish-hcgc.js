/* how-to-get-home-care-clients (MOFU) DRAFT push:
   upload cover/thumb/ladder-infographic/calculator-fallback -> resolve htmlEmbed
   fallback -> splice ladder PNG before the "difference in miniature" paragraph
   (the article-final [IMAGE] marker position) -> createOrReplace drafts.<slug>.
   cta=library. relatedPosts wired at go-live, not here. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles/how-to-get-home-care-clients');
const ASSETS = path.join(ART, 'assets');
const SLUG = 'how-to-get-home-care-clients';

const LADDER_PNG = 'inline-1-inquiry-call-ladder.png';
const FALLBACK_PNG = 'inline-2-client-value-calculator.png';
const PHOTO_BEFORE_TEXT = "Here's the difference in miniature";

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const token = env.SANITY_WRITE_TOKEN;
if (!token) { console.error('NO SANITY_WRITE_TOKEN'); process.exit(1); }

let _k = 5e4; const key = () => 'k' + (_k++).toString(36);

(async () => {
  const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token, useCdn: false });
  const up = async (file) => {
    const a = await client.assets.upload('image', fs.readFileSync(path.join(ASSETS, file)), { filename: file });
    console.log('uploaded', file, '->', a._id); return a._id;
  };
  const ref = (id) => ({ _type: 'reference', _ref: id });

  const coverId = await up('cover.png');
  const thumbId = await up('thumbnail.png');
  const ladderId = await up(LADDER_PNG);
  const fbId = await up(FALLBACK_PNG);

  const doc = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  doc.cover = { _type: 'image', alt: 'A home care agency coordinator taking an inquiry call at her desk, caregiver schedule board behind her', asset: ref(coverId) };
  doc.thumbnail = { _type: 'image', alt: 'A home care coordinator on the phone, taking notes', asset: ref(thumbId) };

  let resolved = 0;
  (doc.body || []).forEach(b => {
    if (b._type === 'htmlEmbed' && b._fallbackFile === FALLBACK_PNG) {
      b.fallbackImage = { _type: 'image', alt: b._fallbackAlt || 'Client value calculator: hours per week times bill rate times months of service', asset: ref(fbId) };
      b.height = b.height || 560; delete b._fallbackFile; delete b._fallbackAlt; resolved++;
    }
  });
  console.log('htmlEmbed fallback resolved:', resolved, '/ 1');
  if (resolved !== 1) { console.error('ERR: fallback NOT resolved'); process.exit(1); }

  const blockText = (b) => b._type === 'block' ? (b.children || []).map(c => c.text).join('').trim() : '';
  const newBody = []; let spliced = false;
  for (const b of doc.body) {
    if (!spliced && blockText(b).startsWith(PHOTO_BEFORE_TEXT)) {
      newBody.push({ _type: 'image', _key: key(), alt: 'The inquiry-call ladder: answer live, their story first, three questions, price with a plan, one next step — then booked', asset: ref(ladderId) });
      spliced = true;
    }
    newBody.push(b);
  }
  doc.body = newBody;
  console.log('ladder infographic spliced:', spliced);
  if (!spliced) { console.error('ERR: anchor paragraph not matched — aborting'); process.exit(1); }

  const res = await client.createOrReplace({ ...doc, _id: 'drafts.' + SLUG });
  console.log('\nDRAFT UPSERTED:', res._id, '| blocks:', doc.body.length, '| faqs:', doc.faqs.length, '| cta:', doc.cta);
  fs.writeFileSync(path.join(ART, '08-sanity.final.json'), JSON.stringify(doc, null, 2));
  console.log('wrote 08-sanity.final.json');
  console.log('\nReview in Studio: drafts.' + SLUG);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
