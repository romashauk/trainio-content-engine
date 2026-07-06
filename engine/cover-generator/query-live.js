/* List published (live) posts — source of truth for cluster state + linking. */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');
const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const c = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });
c.fetch('*[_type=="post" && !(_id in path("drafts.**"))]{ "slug": slug.current, title, "related": count(relatedPosts) } | order(slug asc)')
  .then(r => { console.log('LIVE POSTS:', r.length); r.forEach(p => console.log('-', p.slug, '| rel:' + p.related, '|', p.title)); })
  .catch(e => { console.error('ERR', e.message); process.exit(1); });
