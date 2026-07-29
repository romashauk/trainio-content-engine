# SKILL 07: SEO + AEO polish

**Input:** `06-cited-draft.md`, `01-research.md` (keywords + confirmed funnel stage)
**Output:** `articles/<slug>/07-seo.md` — the **metadata block only**. Do NOT duplicate the article body; the body lives in `06-cited-draft.md` and is assembled at stage 09.
**Standards:** `engine/aeo.md`, `engine/sanity-schema.md`, `brand/guidelines/content_guidelines.md`

Everything this stage produces maps onto the Sanity `post` spec (see `engine/sanity-schema.md`). Produce metadata that's publish-ready, not prose.

## SEO checklist

1. **Title tag** — ≤60 chars, primary keyword near the front; pattern matched to funnel stage (TOFU: "What Is X…" / "X: The Complete Guide"; MOFU: "Best X… [Compared]" / "X vs Y"; BOFU: outcome-specific "How to <result> with X"). Never copy a competitor's title.
2. **Meta description** — ≤155 chars, states the payoff in the funnel's terms (learn / choose / do), keyword included naturally.
3. **Slug** — short kebab-case, keyword only.
4. **H1** — one only; may differ from title tag if it reads better.
5. **Headers** — keywords in H2s only where natural. Reads like SEO → rewrite it.
5b. **Hierarchy audit** — the article must have H3 depth wherever the outline defined subsections; FAQ questions are H3s; no skipped levels (H2→H4). An article whose body is H2-only fails this check — fix before proceeding.
6. **First 100 words** — primary keyword once, plainly.
7. **Keyword stuffing pass** — if density feels mechanical, cut instances. Under-optimized beats over-optimized.
8. **Images** — for each suggested spot: `[IMAGE: what to show — alt: <keyword-relevant alt text>]`.

## AEO checklist (verify against `engine/aeo.md`)

9. **Direct-answer audit** — every question H2 has its 40–60 word self-contained answer block. Count the words; fix violations.
10. **Definition check** — quotable "X is …" sentence present and exact (TOFU mandatory).
11. **Snippet play** — the target section from research matches the winning format (paragraph/list/table) and beats the incumbent on precision and freshness.
12. **Key Takeaways block** — present for articles >1,200 words, each bullet standalone.
13. **Extraction safety** — scan section openings for pronouns/back-references that break standalone extraction; confirm each major H2 carries its engineered quotable and one canonical term is used throughout (aeo rules 8–10).
14. **Schema — do NOT hand-write JSON-LD.** The front-end generates `Article`, `FAQPage` (from `faqs`) and `HowTo` (from `howto`) itself (`engine/sanity-schema.md`). This stage's job is to populate the **structured fields** instead: the 4 `faqs` q/a pairs below, and `howto` (`{name, steps[]}`) when the article carries a real step sequence. Hand-written schema blocks are a bug, not a deliverable.
15. **Fan-out coverage audit** — walk the outline's fan-out matrix row by row: every sub-question is answered in its planned home (or was explicitly rejected there). An unanswered mapped sub-question is a blocking failure.
16. **Competitor-parity gate** — diff the draft section-by-section against the top 3 ranking pages from 01: list every section/claim they have that we lack, and for each either (a) it's covered, (b) add it, or (c) reject it in writing with a reason ("cert-seeker content — wrong reader"). Then confirm the reverse: name what we have that none of them do (the gain element + page-1 gap). Output this as a short table — it's the evidence the article beats the SERP rather than joins it.
17. **Gain-element check** — the outline's declared gain element survived drafting and editing intact, in its assigned section. If it got diluted, restore it.
18. **Length / bloat check** (`brand/guidelines/content_guidelines.md` §Length) — compute the tier target; if the draft is over, trim to range with the delete test (remove a section — if no mapped fan-out question loses its answer, the cut stands). **Hard cap 2,500.** Confirm the front-matter `word_count` reflects the outline target.
19. **Formatting audit** — labeled verdicts/callouts (`**Best for:** …`) each sit on their own bold-led row with blank lines around them, genuine enumerations are real bulleted lists, and Trainio's own brand name is linked to `https://www.trainio.ai` wherever competitors' names are linked (`skills/05-draft.md` → Formatting).
20. **Positioning audit** — nothing in the article positions or compares Trainio as an LMS / training platform / system of record; plan-limited claims (HIPAA BAAs, SSO, HRIS) are marked Enterprise-only.
21. **Run the linter** — `node engine/lint-article.js articles/<slug>/article-final.md` and resolve every ⚠ (link caps, external 2–4 / listicle exception, TOFU conversion links, word_count ±20%, 2,500 cap, sub-50-word sections, leftover [CLAIM-CHECK]) before stage 08.

## Reading time

Compute at ≈200 wpm and round to an **integer number of minutes** (e.g. `8`).

## FAQ — exactly 4 (→ the `faqs` array)

Produce **exactly four** Q&A pairs — no more, no fewer (`engine/sanity-schema.md`).

- **Questions:** real-search-style (pull from People Also Ask / alsoasked for the primary keyword), contractions, **sentence case**, start with an interrogative (What/How/Why/Can/Does/Is), question mark only, no emoji.
- **Answers:** **40–80 words**, direct-answer-first, standalone (no reliance on article context). Plain text, no HTML.
- **Primary keyword** appears naturally in **≥1 answer** (ideally the first); secondary/LSI across the others — never forced.
- **Trainio** appears as an example in at most **2 of the 4** answers, outcome-first, never as an LMS. **No superlatives** ("the best", "the only").
- **CTA:** at most **one**, in the **final answer only**, pointing at the article's chosen `/solutions/<setting>` LP.
- The body heading must be literally `## FAQ` — the compiler only populates `faqs[]` from that exact heading. Questions are H3s under it.

## Output format (`07-seo.md` — exactly this, metadata only)

```
## Metadata (→ Sanity post)
Title tag: …            (≤60 chars; primary keyword front-loaded)
Meta description: …     (≤155 chars; primary + 1 secondary + CTA)
Slug: …                 (kebab-case; matches the article folder)
Funnel stage / category / cta: …
word_count (target, §Length tier): …    (goes into article-final.md front-matter)
reading-time: "N"

## Keyword-placement audit
- Primary in title / first 100w / last 100w / ≥1 heading: ✅ / ⚠️ (note)
- Density: …% · Secondary keywords used: …

## Heading-hierarchy audit
- H1 → H2 → H3, no skipped levels: ✅ / ⚠️ (note) · One H1, body starts at H2

## Image specs
- [IMAGE 1] placement: <section> — spec: <what to show / which infographic archetype> — alt: <keyword-relevant alt>
- [IMAGE 2] …

## FAQ (exactly 4 → `faqs` array — plain text, NOT JSON-LD)
Q1: …   A1: … (40–80 words)
Q2: …   A2: …
Q3: …   A3: …
Q4: …   A4: …

## howto (only if the article carries a real step sequence → `howto` field)
name: …
steps: [ …, …, … ]

## Coverage audits
- Fan-out matrix: N/N mapped sub-questions answered (rejections + reasons listed)
- Gain element: intact in <section> ✅ / restored (note)
- Size: N words vs tier target <x–y> (Tier A/B/C, ≤2,500) ✅ / ⚠️ (sections cut by the delete test listed)
- Formatting + positioning audits: ✅ / ⚠️ (note)

## Competitor-parity table
| Their section/claim (top 3 from 01) | covered / added / rejected (reason) |
|---|---|
- Only we have: <gain element + the gap none of the top 3 covers>

## Changes to apply at stage 09
- <bullet per change — stage 09 applies these when assembling article-final.md>
```

Do NOT duplicate the full article text here, and do NOT write JSON-LD anywhere in this file.
