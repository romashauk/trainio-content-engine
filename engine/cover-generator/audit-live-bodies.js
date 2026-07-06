/* Read-only audit: map every live post's body blocks (type/style/snippet) to find
   htmlEmbed blocks adjacent to static twins (tables/H3 runs) + inline infographic images. */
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
  const posts = await client.fetch('*[_type=="post" && !(_id in path("drafts.**"))]{_id, title, body}');
  for (const p of posts.sort((a, b) => a._id.localeCompare(b._id))) {
    const hasEmb = (p.body || []).some(b => b._type === 'htmlEmbed');
    const imgs = (p.body || []).filter(b => b._type === 'image');
    if (!hasEmb && imgs.length === 0) continue;
    console.log('\n=== ' + p._id + ' — ' + p.title);
    (p.body || []).forEach((b, i) => {
      if (b._type === 'block') {
        const t = (b.children || []).map(c => c.text).join('');
        if (b.style && b.style !== 'normal') console.log(`  [${i}] ${b.style}: ${t.slice(0, 70)}`);
        return;
      }
      if (b._type === 'htmlEmbed') console.log(`  [${i}] >>> htmlEmbed key=${b._key} title="${b.title || ''}" htmlLen=${(b.html || '').length} fallback=${b.fallbackImage ? 'yes' : 'NO'}`);
      else if (b._type === 'image') console.log(`  [${i}] IMAGE key=${b._key} alt="${(b.alt || '').slice(0, 70)}"`);
      else if (b._type === 'table') console.log(`  [${i}] TABLE key=${b._key} rows=${(b.rows || []).length} firstRow="${((b.rows || [])[0]?.cells || []).join(' | ').slice(0, 70)}"`);
      else console.log(`  [${i}] ${b._type} key=${b._key}`);
    });
  }
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
