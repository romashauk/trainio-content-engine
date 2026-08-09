/* Republish an EDITED article over its live doc from freshly compiled 08-sanity.json.
   Preserves from live: date, cover, thumbnail, relatedPosts, seo; re-marries htmlEmbed
   fallbackImages by order; re-inserts live inline image blocks after their preceding
   heading (same heading text in fresh body); sets updated=today.
   Usage: node golive-update.js <slug> */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const slug = process.argv[2];
if (!slug) { console.error('USAGE: node golive-update.js <slug>'); process.exit(1); }

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ART = path.join(ROOT, 'Blog articles engine/articles', slug);
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });

const headText = (b) => (b && b._type === 'block' && /^h[23]$/.test(b.style)) ? (b.children || []).map(c => c.text).join('').trim() : null;

(async () => {
  const fresh = JSON.parse(fs.readFileSync(path.join(ART, '08-sanity.json'), 'utf8'));
  const live = await client.getDocument(slug);
  if (!live) { console.error('NO LIVE DOC for', slug); process.exit(1); }

  // 1. embeds: LIVE is the source of truth for which embeds exist (the 2026-07-02 one-render
  //    cleanup deliberately removed embeds from several posts — never re-introduce them here).
  //    If live has none, drop fresh embeds; otherwise marry live fallbackImages by order.
  const liveEmb = (live.body || []).filter(b => b._type === 'htmlEmbed');
  if (liveEmb.length === 0) {
    const dropped = (fresh.body || []).filter(b => b._type === 'htmlEmbed').length;
    if (dropped) { fresh.body = fresh.body.filter(b => b._type !== 'htmlEmbed'); console.log('embeds dropped to match live cleanup state:', dropped); }
  } else {
    const freshEmb = (fresh.body || []).filter(b => b._type === 'htmlEmbed');
    freshEmb.forEach((e, i) => {
      if (liveEmb[i] && liveEmb[i].fallbackImage) { e.fallbackImage = liveEmb[i].fallbackImage; e.height = liveEmb[i].height || e.height; }
      delete e._fallbackFile; delete e._fallbackAlt;
    });
    if (liveEmb.length !== freshEmb.length) console.warn('WARN embed count live', liveEmb.length, 'vs fresh', freshEmb.length);
  }

  // 2. inline images: for each live image block, find its preceding heading and re-insert after the same heading in fresh
  const pending = []; let lastHead = null;
  (live.body || []).forEach(b => {
    const h = headText(b); if (h) { lastHead = h; return; }
    if (b._type === 'image') pending.push({ head: lastHead, block: b });
  });
  let inserted = 0;
  pending.forEach(({ head, block }) => {
    if (!head) { console.warn('WARN image with no preceding heading — appending at end'); fresh.body.push(block); inserted++; return; }
    const idx = fresh.body.findIndex(b => headText(b) === head);
    if (idx === -1) { console.warn('WARN heading not found in fresh for image:', JSON.stringify(head), '— image DROPPED'); return; }
    // insert after the heading and after any images already re-inserted there (stable order)
    let at = idx + 1;
    while (at < fresh.body.length && fresh.body[at]._type === 'image') at++;
    fresh.body.splice(at, 0, block); inserted++;
  });
  console.log('inline images re-inserted:', inserted, '/', pending.length);

  // 3. merge: fresh content + preserved live meta
  const doc = { ...fresh, _id: slug };
  doc.date = live.date;                       // keep original publish date
  doc.updated = new Date().toISOString().slice(0, 10);
  if (live.cover) doc.cover = live.cover;
  if (live.thumbnail) doc.thumbnail = live.thumbnail;
  if (live.relatedPosts) doc.relatedPosts = live.relatedPosts;
  if (live.seo) doc.seo = live.seo;

  const res = await client.createOrReplace(doc);
  console.log('UPDATED LIVE:', res._id, '| blocks:', doc.body.length, '| faqs:', (doc.faqs || []).length, '| title:', doc.title);
  console.log('date kept:', doc.date, '| updated:', doc.updated, '| relatedPosts:', (doc.relatedPosts || []).length);
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
