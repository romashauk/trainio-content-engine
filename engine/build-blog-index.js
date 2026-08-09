/* Regenerate brand/blog-index.md from the LIVE Sanity corpus (ported from the EdMe engine's
   build-blog-index pattern, 2026-07-16). Run whenever a post ships or before any cannibalization check:
     cd "Blog articles engine/engine" && NODE_PATH="cover-generator/node_modules" node build-blog-index.js
   Token: SANITY_WRITE_TOKEN in the parent-root .env.local (read-only use here). */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = path.resolve(__dirname, '..', '..'); // "Content engine SEO:GEO trainio"
const OUT = path.resolve(__dirname, '..', 'brand', 'blog-index.md');

const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({ projectId: 'n2w2n2d7', dataset: 'production', apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false });

const CAT_ORDER = ['healthcare-communication', 'training-programs', 'de-escalation', 'onboarding-retention'];
const esc = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ').trim();
const trunc = (s, n) => { s = esc(s); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };

// hand-maintained blocks preserved across regenerations
const STATIC_FOOTER = `## Link-target pages (non-blog)
- \`/library\` + \`/library/<category>/<scenario>\` — the scenario library (house/funnel links, uncapped in lint; TOFU/soft CTA target)
- \`/demo\` — book a demo (MOFU/BOFU CTA — never linked from TOFU bodies; per Roman, prefer /solutions or /library in bodies)
- \`/solutions/*\` — solutions landing pages (route conversion CTAs to the relevant one; overrides /demo default per Roman)
- Blog categories: \`/blog/category/healthcare-communication\` · \`/de-escalation\` · \`/training-programs\` · \`/onboarding-retention\`
`;

(async () => {
  const posts = await client.fetch(`*[_type=="post" && !(_id in path("drafts.**"))]{
    title, "slug": slug.current, funnelStage, cta, date, description,
    "cat": category->slug.current, "catTitle": category->title,
    "rel": count(coalesce(relatedPosts, []))
  } | order(date desc)`);

  const byCat = {};
  posts.forEach(p => { const c = p.cat || 'uncategorized'; (byCat[c] = byCat[c] || []).push(p); });
  const cats = [...CAT_ORDER.filter(c => byCat[c]), ...Object.keys(byCat).filter(c => !CAT_ORDER.includes(c))];
  const funnelCounts = posts.reduce((a, p) => { a[p.funnelStage] = (a[p.funnelStage] || 0) + 1; return a; }, {});

  let md = `# Trainio — Blog Content Index (internal-linking corpus)

**AUTO-GENERATED** from live Sanity (project \`n2w2n2d7\`, dataset \`production\`; type \`post\`, non-draft) by \`engine/build-blog-index.js\` on ${new Date().toISOString().slice(0, 10)} — do not hand-edit rows; re-run the script instead. **${posts.length} published posts.** Post URL: \`https://www.trainio.ai/blog/<slug>\`.

**Used by:** stage 01 (cannibalization gate — check here before committing a keyword), stage 02 (internal-link targets + reciprocal-link planning), stage 06 (link audit), stage 09 (reciprocal \`relatedPosts\` — keep each post's list at 3–4).

**By funnel:** ${['TOFU', 'MOFU', 'BOFU'].map(f => f + ' ' + (funnelCounts[f] || 0)).join(' · ')}
**By category:** ${cats.map(c => c + ' ' + byCat[c].length).join(' · ')}

`;

  for (const c of cats) {
    md += `## ${c} (${byCat[c].length})\n\n| Title | slug | Funnel | cta | Date | rel | Summary |\n|---|---|---|---|---|---|---|\n`;
    for (const p of byCat[c]) {
      md += `| ${esc(p.title)} | ${p.slug} | ${p.funnelStage || '?'} | ${p.cta || '—'} | ${p.date || '—'} | ${p.rel} | ${trunc(p.description, 150)} |\n`;
    }
    md += '\n';
  }
  md += STATIC_FOOTER;

  fs.writeFileSync(OUT, md);
  console.log('WROTE', OUT);
  console.log('posts:', posts.length, '| by funnel:', JSON.stringify(funnelCounts), '| cats:', cats.join(', '));
  const fat = posts.filter(p => p.rel > 4);
  if (fat.length) console.log('⚠ relatedPosts >4 (curation debt):', fat.map(p => p.slug + '(' + p.rel + ')').join(', '));
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
