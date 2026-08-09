/* Compile stage 08: article-final.md (+ front matter) -> Sanity `post` document JSON.
   Implements the block contract in engine/sanity-schema.md.
   Handles: headings, paragraphs (bold/links), bullet lists, Key-takeaways callout,
   markdown tables, FAQ -> faqs[], howto (Week H3s), and skips production markers
   ([IMAGE]/[INTERACTIVE]/[CTA-SLOT]/[LINK]) which are resolved at the asset/publish step.
   Usage: node compile-article.js <articleDir> [outFile] */
const fs = require('fs');
const path = require('path');

const CATEGORY = {
  'healthcare-communication': 'lam0QrU1I74uWM1Y3m3Kdc',
  'de-escalation': 'lam0QrU1I74uWM1Y3m3LAW',
  'onboarding-retention': 'v2QPAS0EbzGFgyFjtWfLuf',
  'training-programs': 'HipUx4AkhoAVzOqaoIy1Pv',
};
const AUTHOR = 'HipUx4AkhoAVzOqaoIy12z';

let _k = 0; const k = () => 'k' + (_k++).toString(36);
const span = (text, marks = []) => ({ _type: 'span', _key: k(), marks, text });
const stripMd = (s) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();

function inline(text, markDefs) {
  const spans = [];
  const re = /\*\*([^*]+)\*\*|\*([^*\n]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) spans.push(span(text.slice(last, m.index)));
    if (m[1] !== undefined) spans.push(span(m[1], ['strong']));
    else if (m[2] !== undefined) spans.push(span(m[2], ['em']));
    else { const key = k(); markDefs.push({ _type: 'link', _key: key, href: m[4] }); spans.push(span(m[3], [key])); }
    last = re.lastIndex;
  }
  if (last < text.length) spans.push(span(text.slice(last)));
  if (!spans.length) spans.push(span(text));
  return spans;
}
function block(text, style = 'normal', extra = {}) {
  const markDefs = []; const children = inline(text, markDefs);
  return { _type: 'block', _key: k(), style, markDefs, children, ...extra };
}
const bullet = (t) => block(t, 'normal', { level: 1, listItem: 'bullet' });
const isMarker = (t) => /^\[(IMAGE|INTERACTIVE|CTA-SLOT|LINK|INTERNAL-LINK|VIDEO|SCREENSHOT)\b/i.test(t);

const dir = process.argv[2];
const out = process.argv[3] || path.join(dir, '08-sanity.json');
const md = fs.readFileSync(path.join(dir, 'article-final.md'), 'utf8');

const fm = {}; let body = md;
const fmm = md.match(/^---\n([\s\S]*?)\n---\n?/);
if (fmm) { body = md.slice(fmm[0].length);
  fmm[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i < 0) return;
    fm[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^"(.*)"$/, '$1'); }); }
const lines = body.split('\n');

const res = { headline: null, blocks: [], faqs: [], howto: null, markers: { image: 0, interactive: 0, cta: 0, video: 0, screenshot: 0 } };
let inFAQ = false, pendingTakeaways = false, takeaways = [], curFaq = null;
const flushTakeaways = () => { if (takeaways.length) res.blocks.push({ _type: 'callout', _key: k(), tone: 'takeaways', content: takeaways.slice() }); takeaways = []; pendingTakeaways = false; };
const flushFaq = () => { if (curFaq && curFaq.a) res.faqs.push(curFaq); curFaq = null; };

for (let i = 0; i < lines.length; i++) {
  const t = lines[i].trim();
  if (!t) continue;

  // markdown table: a run of lines starting with '|'
  if (t.startsWith('|')) {
    const rows = [];
    while (i < lines.length && lines[i].trim().startsWith('|')) {
      const cells = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => stripMd(c));
      if (!cells.every(c => /^:?-{2,}:?$/.test(c.trim()) || c.trim() === '')) rows.push(cells); // skip separator row
      i++;
    }
    i--;
    if (rows.length) res.blocks.push({ _type: 'table', _key: k(), hasHeaderRow: true, rows: rows.map(cells => ({ _type: 'row', _key: k(), cells })) });
    flushTakeaways(); continue;
  }
  if (isMarker(t)) {
    if (/^\[IMAGE/i.test(t)) { res.markers.image++; continue; }
    if (/^\[SCREENSHOT/i.test(t)) { res.markers.screenshot++; continue; } // competitor shot — captured/framed/uploaded + inserted as inline image at publish
    if (/^\[CTA-SLOT/i.test(t)) { res.markers.cta++; continue; }
    if (/^\[VIDEO/i.test(t)) {
      res.markers.video++;
      var vUrl = (t.match(/url=([^\s\]|]+)/i) || [])[1];
      var vTitle = (t.match(/title:\s*([^|\]]+)/i) || [])[1]; if (vTitle) vTitle = vTitle.trim();
      if (vUrl) { flushTakeaways(); res.blocks.push({ _type: 'youtube', _key: k(), url: vUrl, ...(vTitle ? { title: vTitle } : {}) }); }
      else console.error('  [VIDEO] marker missing url=');
      continue;
    }
    if (/^\[INTERACTIVE/i.test(t)) {
      res.markers.interactive++;
      var fileM = t.match(/file=([^\s\]]+)/i);
      if (fileM) {
        var fb = (t.match(/fallback=([^\s\]]+)/i) || [])[1];
        var alt = (t.match(/alt:\s*([^|\]]+)/i) || [])[1]; if (alt) alt = alt.trim();
        var title = (t.match(/title:\s*([^|\]]+)/i) || [])[1]; if (title) title = title.trim();
        try {
          var frag = fs.readFileSync(path.join(dir, 'interactives', fileM[1]), 'utf8').trim();
          var blk = { _type: 'htmlEmbed', _key: k(), mode: 'inline', title: title || '', html: frag };
          if (fb) { blk._fallbackFile = fb; blk._fallbackAlt = alt || ''; }
          flushTakeaways(); res.blocks.push(blk);
        } catch (e) { console.error('  [INTERACTIVE] file not found:', fileM[1]); }
      }
      continue;
    }
    continue;
  }
  if (/^#\s+/.test(t)) { res.headline = t.replace(/^#\s+/, ''); continue; }
  if (/^##\s+/.test(t)) { flushTakeaways(); flushFaq(); const h = t.replace(/^##\s+/, '');
    if (/^faq$/i.test(h)) { inFAQ = true; continue; } inFAQ = false; res.blocks.push(block(h, 'h2')); continue; }
  if (/^###\s+/.test(t)) { const h = t.replace(/^###\s+/, '');
    if (inFAQ) { flushFaq(); curFaq = { _type: 'faq', _key: k(), q: h, a: '' }; }
    else { flushTakeaways(); res.blocks.push(block(h, 'h3')); } continue; }
  if (/^-\s+/.test(t)) { const item = t.replace(/^-\s+/, ''); (pendingTakeaways ? takeaways : res.blocks).push(bullet(item)); continue; }
  if (/^\*\*Key takeaways\*\*$/i.test(t)) { pendingTakeaways = true; continue; }
  if (inFAQ && curFaq) { curFaq.a += (curFaq.a ? ' ' : '') + stripMd(t); continue; }
  flushTakeaways(); res.blocks.push(block(t));
}
flushTakeaways(); flushFaq();

const weekSteps = res.blocks.filter(b => b.style === 'h3' && /^Week\s+\d/i.test(b.children?.[0]?.text || '')).map(b => b.children.map(c => c.text).join(''));
if (weekSteps.length) res.howto = { name: (fm.title || 'How-to') + ' steps', steps: weekSteps };

const catSlug = (fm.category || '').split('/').filter(Boolean).pop();
const catId = CATEGORY[catSlug] || CATEGORY['healthcare-communication'];
const funnel = (fm.funnel_stage || '').match(/TOFU|MOFU|BOFU/i)?.[0]?.toUpperCase() || 'TOFU';
const cta = (fm.cta || '').trim() || (funnel === 'BOFU' ? 'trial' : (funnel === 'MOFU' ? 'demo' : 'library'));
const tags = [fm.target_keyword, ...(fm.secondary_keywords || '').split(',')].map(s => s && s.trim()).filter(Boolean);

const doc = {
  _id: 'drafts.' + fm.slug, _type: 'post',
  title: fm.title, slug: { _type: 'slug', current: fm.slug },
  headline: res.headline, description: fm.meta,
  funnelStage: funnel, cta, tags, date: new Date().toISOString().slice(0, 10),
  author: { _type: 'reference', _ref: AUTHOR }, category: { _type: 'reference', _ref: catId },
  body: res.blocks, faqs: res.faqs, ...(res.howto ? { howto: res.howto } : {}),
};
fs.writeFileSync(out, JSON.stringify(doc, null, 2));
const hist = {}; doc.body.forEach(b => { const t = b._type === 'block' ? (b.listItem ? 'list' : b.style) : b._type; hist[t] = (hist[t] || 0) + 1; });
console.log('WROTE', out);
console.log('title:', doc.title, '| funnel/cat/cta:', funnel, catSlug, cta);
console.log('body blocks:', doc.body.length, JSON.stringify(hist));
console.log('faqs:', doc.faqs.length, '| markers skipped:', JSON.stringify(res.markers));

// --- Link & length compliance lint (governing spec: brand/guidelines/linking_strategy_guidelines.md) ---
const INTERNAL_CAP = { TOFU: 5, MOFU: 7, BOFU: 6 };
let extLinks = 0, intLinks = 0, houseLinks = 0; const tofuConv = [];
doc.body.forEach(b => (b.markDefs || []).forEach(d => {
  if (d._type !== 'link' || !d.href) return;
  if (/^https?:\/\//i.test(d.href)) extLinks++;
  else if (/^\/library(\/|$)/i.test(d.href)) houseLinks++; // /library = house/funnel links (like the CTA), not editorial internal — uncapped
  else if (d.href.startsWith('/')) { intLinks++;
    if (/^\/(demo|pricing|signup|trial|free-trial|get-started)\b/i.test(d.href)) tofuConv.push(d.href); }
}));
const wordCount = doc.body.reduce((n, b) => {
  let txt = '';
  if (b._type === 'block') txt = (b.children || []).map(c => c.text).join(' ');
  else if (b._type === 'table') txt = (b.rows || []).map(r => (r.cells || []).join(' ')).join(' ');
  else if (b._type === 'callout') txt = (b.content || []).join(' ');
  return n + (txt.trim() ? txt.trim().split(/\s+/).length : 0);
}, 0) + (doc.faqs || []).reduce((n, f) => n + ((f.q || '') + ' ' + (f.a || '')).trim().split(/\s+/).length, 0);
const cap = INTERNAL_CAP[funnel] || 5;
const warns = [];
if ((doc.description || '').length > 155) warns.push('description ' + doc.description.length + ' chars (>155; Studio errors at 170)');
// BOFU-listicle exception mirrors engine/lint-article.js: Compare/Best/Alternatives/Versus
// intent waives the external cap (vendor links are the content), floor >=2 stays.
const listicleIntent = ['best', 'alternatives', 'versus', 'compare'].includes((fm.type_of_intent || '').trim().toLowerCase());
if (listicleIntent) {
  if (extLinks < 2) warns.push('external ' + extLinks + ' (floor >=2 even with the listicle exception)');
} else if (extLinks < 2 || extLinks > 4) warns.push('external ' + extLinks + ' (need 2-4, DR50+)');
if (intLinks > cap) warns.push('internal ' + intLinks + ' (>' + funnel + ' cap ' + cap + ')');
if (funnel === 'TOFU' && tofuConv.length) warns.push('TOFU links to ' + tofuConv.join(', ') + ' (forbidden in TOFU)');
console.log('links:', extLinks + ' external / ' + intLinks + ' internal / ' + houseLinks + ' house(/library)', '| ~words:', wordCount);
console.log(warns.length ? ('⚠ COMPLIANCE: ' + warns.join(' · ')) : ('✓ linking OK (2-4 ext, internal ≤' + cap + ', no TOFU conversion links)'));
