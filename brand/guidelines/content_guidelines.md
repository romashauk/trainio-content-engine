# Trainio — Content Guidelines (testable SEO/AEO rules)

Trainio-native rules the engine enforces. Voice/positioning: `brand/style-guide.md` + `brand/guidelines/product_positioning.md`. Linking: `brand/guidelines/linking_strategy_guidelines.md`. This file owns **article length (§Length)** and the testable on-page SEO checks.

## Length — competition tiers (canonical; enforced by `engine/lint-article.js`)

Size to the evidence, not a template. Words exist to (a) beat the content-matched pages that actually rank and (b) answer the fan-out matrix — nothing else earns length. At DR 1.4, in a weak SERP the first substantive, citable answer wins by existing; extra words dilute the quotable chunks AI engines lift.

- A **real competitor** = a content-matched article on page 1. Directories, data stubs, forum threads, vendor category pages don't count.
- Flow: **stage 01** records the tier + median word count of the real competitors → **stage 03** derives the target with visible arithmetic (sections × chunk sizes; listings × per-tier depth) and writes it into front-matter `word_count:` → **stage 07** runs the bloat/trim check → **`engine/lint-article.js`** enforces ±20% of `word_count` and the hard cap.

| Tier | Evidence | Word target |
|---|---|---|
| **A — no real competition** | no KD/SERP data, or page 1 is directories/stubs (news-window land-grabs) | **1,000–1,800** (BOFU listicle 1,200–1,800, light per-listing depth) |
| **B — normal** | real but beatable content-matched pages | **median of top-3 real competitors ±20%, kept within 1,500–2,500** |
| **C — contested** | strong content-matched pages across page 1 | **2,000–2,500** — win on parity + the gap plan, not bulk |

- **Hard cap: 2,500 words, any article.** Exceeding it needs explicit approval at the outline checkpoint, recorded in the outline.
- Every planned section maps to a fan-out sub-question, the declared gain element / page-1 gap, or a reader decision. **Delete test (stage 07):** remove the section — if no mapped question loses its answer, the cut stands.
- BOFU listicle per-listing depth by tier: light ~120–180 / standard ~200–280 / full ~300–430 words (`engine/templates/listicle.md`); the Trainio entry may run one depth level above competitor listings.

## Keyword usage
- Primary keyword in the title (exact match preferred), in the first 100 words, in the last 100 words, and in ≥1 H2/H3.
- Keyword density ~0.8–1.2% (occurrences ÷ words). Above 1.2% = stuffing → cut instances. Under-optimized beats over-optimized.
- One canonical term per concept, article-wide (`engine/aeo.md` rule 10); vary the surrounding prose, not the entity name.
- 3–7 secondary keywords; a secondary/variant roughly every 150–250 words, naturally.

## Metadata
- `title` (title tag): **≤60 chars**, primary keyword front-loaded, written for CTR (informative, not clickbait). Titles use numerals ("7 best…", never "seven").
- `meta`: **≤155 chars**, payoff in the funnel's terms + primary keyword naturally.
- `slug`: short kebab-case, keyword only.

## Structure & AEO
- Heading hierarchy H1 → H2 → H3, never skip levels. FAQ questions are `###`, mirroring PAA phrasing exactly (`engine/aeo.md`).
- Every question-formed heading is followed immediately by a 40–60-word direct answer.
- Skeleton: intro → key takeaways (articles >1,200w) → body → FAQ. Intro ≤120w, states the cost then the payoff.
- Chunk self-containment + one engineered quotable per H2 + numbers over adjectives: `engine/aeo.md` rules 8–11.

## Quality (the gain gate — `skills/03-outline.md`)
- **Information gain is mandatory:** every article ships ≥1 concrete element no competitor page has — an anonymized buyer quote (VoC), product data, a coined framework, or an original mini-analysis. Well-structured synthesis of the same sources fails.
- **Page-1 gap:** the draft states, in one sentence, the specific thing every current page-1 result misses — and visibly fills it.
- **Concreteness quota:** every H2 carries ≥1 artifact (number, worked example, script line, named case). Advice-only sections get cut or rebuilt.
- **One render per content unit:** the same data never appears in two formats (a table AND an infographic of the same rows fails; a text "Pricing:" line next to a pricing widget fails).
- Banned words/openers, first-person anchors, section anti-symmetry: `skills/05b-humanize.md`.
