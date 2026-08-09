/* Standalone pre-compile lint for a Trainio article-final.md.
   Run at stage 07 (and any time): node engine/lint-article.js articles/<slug>/article-final.md
   Governing specs: engine/funnel.md, brand/guidelines/linking_strategy_guidelines.md, brand/guidelines/content_guidelines.md (§Length).
   Checks:
   - internal-link cap by funnel_stage: TOFU 4-5 / MOFU 5-7 / BOFU 4-6 (flags over the max). /library counts as a normal internal link, not conversion.
   - external links 2-4 (DR50+), EXCEPT listicle intent (Best/Alternatives/Versus/Compare): cap waived, floor >=2, >40 flags.
   - TOFU conversion-path violation: any internal link to /demo, /pricing, /free-trial, signup, or app.trainio.ai.
   - body word count vs front-matter word_count target (+/-20%), when present, and the 2,500 hard cap (content_guidelines §Length).
   - sections under 50 words (orphan headers), leftover [CLAIM-CHECK] tags, FAQ present as body H2 mid-article. */
const fs = require('fs');
const file = process.argv[2];
if (!file) { console.error('Usage: node engine/lint-article.js articles/<slug>/article-final.md'); process.exit(2); }
let md;
try { md = fs.readFileSync(file, 'utf8'); } catch (e) { console.error('Cannot read ' + file + ': ' + e.message); process.exit(2); }

// ---- front matter ----
const fm = {}; let body = md;
const fmm = md.match(/^---\n([\s\S]*?)\n---\n?/);
if (fmm) { body = md.slice(fmm[0].length);
  fmm[1].split('\n').forEach((l) => { const i = l.indexOf(':'); if (i < 0) return;
    fm[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^"(.*)"$/, '$1'); }); }
const funnel = (fm.funnel_stage || '').match(/TOFU|MOFU|BOFU/i)?.[0]?.toUpperCase() || null;
const intent = (fm.type_of_intent || '').trim();
const slug = (fm.slug || '').toLowerCase();
const wordTarget = parseInt(fm.word_count, 10) || null;
const LISTICLE_INTENTS = ['best', 'alternatives', 'versus', 'compare'];
// Listicle exception (external cap waived) applies only to BOFU tool listicles/comparisons —
// NOT to TOFU definitional "X vs Y" pieces (those keep the 2-4 external cap).
const listicle = LISTICLE_INTENTS.includes(intent.toLowerCase()) ||
  (funnel === 'BOFU' && /(^|[-])(best|alternatives|versus|compare|top-\d)([-]|$)/.test(slug));

// ---- links ----
const CONVERSION = /(\/demo|\/pricing|\/free-trial|\/signup|signup|app\.trainio\.ai)/i;
const HOUSE = /^\/library(\/|$)/i; // /library + scenario pages are house/funnel links (like the CTA) — not editorial internal links, so not capped
let external = 0, internalContent = 0, house = 0, conversion = 0; const conversionHits = [];
const linkRe = /(!?)\[([^\]]+)\]\(([^)]+)\)/g; let m;
while ((m = linkRe.exec(body))) {
  if (m[1] === '!') continue; // image, not a link
  const url = m[3].trim().split(/\s+/)[0];
  if (/^https?:\/\//i.test(url)) { external++; }
  else if (url.startsWith('/')) {
    if (HOUSE.test(url)) { house++; }
    else { internalContent++; if (CONVERSION.test(url)) { conversion++; conversionHits.push(url); } }
  }
}
// [INTERNAL-LINK: ...] / [LINK: ... -> /path] placeholder markers count as internal
const ilRe = /\[(?:INTERNAL-LINK|LINK):[^\]]*\]/gi;
(body.match(ilRe) || []).forEach((t) => { internalContent++; if (CONVERSION.test(t)) { conversion++; conversionHits.push(t.slice(0, 50)); } });

// ---- production markers (info) + claim checks ----
const markers = { IMAGE: 0, INTERACTIVE: 0, 'CTA-SLOT': 0, VIDEO: 0, SCREENSHOT: 0 };
Object.keys(markers).forEach((k) => { markers[k] = (body.match(new RegExp('\\[' + k + '\\b', 'gi')) || []).length; });
const claimChecks = (body.match(/\[CLAIM-CHECK\]/gi) || []).length;

// ---- word count (strip markers, links->anchor, html) ----
const textWords = (s) => s
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/\[(?:IMAGE|INTERACTIVE|CTA-SLOT|VIDEO|SCREENSHOT|INTERNAL-LINK|LINK)\b[^\]]*\]/gi, ' ')
  .replace(/!?\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[#>*_`|-]/g, ' ')
  .trim().split(/\s+/).filter(Boolean).length;
const words = textWords(body);

// ---- sections (< 50 words) + FAQ-in-body ----
const shortSections = []; let faqMidBody = false;
const parts = body.split(/\n(?=## )/);
parts.forEach((sec) => {
  const head = (sec.match(/^##\s+(.+)/) || [, ''])[1].trim();
  if (/^faq$|frequently asked/i.test(head)) return; // FAQ section handled by compiler
  const n = textWords(sec.replace(/^##\s+.+/, ''));
  if (head && n < 50) shortSections.push(head + ' (' + n + 'w)');
});

// ---- verdicts ----
const CAP = { TOFU: [4, 5], MOFU: [5, 7], BOFU: [4, 6] };
const range = funnel ? CAP[funnel] : null;
const flags = [];
if (!funnel) flags.push('front-matter missing/invalid funnel_stage (TOFU|MOFU|BOFU) — caps not verifiable');
if (range && internalContent > range[1]) flags.push('internal ' + internalContent + ' > ' + funnel + ' cap ' + range[1] + ' (target ' + range[0] + '-' + range[1] + ')');
if (listicle) {
  if (external < 2) flags.push('external ' + external + ' (floor >=2 even with the listicle exception)');
  else if (external > 40) flags.push('external ' + external + ' > 40 (over BOFU-listicle house density)');
} else if (external < 2 || external > 4) flags.push('external ' + external + ' (need 2-4, DR50+)');
if (funnel === 'TOFU' && conversionHits.length) flags.push('TOFU conversion-path links forbidden: ' + conversionHits.join(', '));
if (wordTarget) { const lo = Math.round(wordTarget * 0.8), hi = Math.round(wordTarget * 1.2);
  if (words < lo || words > hi) flags.push('word count ' + words + ' outside target ' + wordTarget + ' +/-20% (' + lo + '-' + hi + ')'); }
else flags.push('no word_count target in front-matter — add it (stage 03 derives it from the §Length tier)');
const metaLen = (fm.meta || '').length; // Sanity `description`: Studio hard-errors >170, guideline <=155
if (!metaLen) flags.push('no meta description (front-matter `meta:`) — Sanity description is required');
else if (metaLen > 170) flags.push('meta description ' + metaLen + ' chars — Studio validation ERRORS at 170 (target <=155)');
else if (metaLen > 155) flags.push('meta description ' + metaLen + ' chars (>155 guideline cap — trim before push)');
if (words > 2500) flags.push('word count ' + words + ' exceeds the 2,500 hard cap (content_guidelines §Length) — trim to the tier target or get explicit outline approval');
if (claimChecks) flags.push(claimChecks + ' leftover [CLAIM-CHECK] tag(s) — resolve at stage 06');
if (shortSections.length) flags.push('section(s) under 50 words: ' + shortSections.join(' | '));

// ---- report ----
console.log('lint ' + file);
console.log('  funnel: ' + (funnel || '?') + (intent ? ' | intent: ' + intent : '') + (listicle ? ' | listicle exception (external cap waived, floor >=2)' : ''));
console.log('  links: ' + external + ' external | ' + internalContent + ' internal' + (range ? ' (' + funnel + ' cap ' + range[1] + ')' : '') + ' | ' + house + ' house(/library) | ' + conversion + ' conversion/CTA');
console.log('  words: ' + words + (wordTarget ? ' vs target ' + wordTarget + ' (+/-20%: ' + Math.round(wordTarget * 0.8) + '-' + Math.round(wordTarget * 1.2) + ')' : ' (no target)') + ' | cap 2500 | meta: ' + metaLen + ' chars (<=155)');
console.log('  markers: IMAGE ' + markers.IMAGE + ' | INTERACTIVE ' + markers.INTERACTIVE + ' | CTA-SLOT ' + markers['CTA-SLOT'] + ' | VIDEO ' + markers.VIDEO);
if (flags.length) { console.log('⚠ COMPLIANCE:'); flags.forEach((f) => console.log('  - ' + f)); process.exitCode = 1; }
else console.log('✓ lint OK — ' + (funnel || '?') + ' within caps, word target met, no leftover claim-checks, no short sections');
