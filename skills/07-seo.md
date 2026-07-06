# SKILL 07: SEO + AEO polish

**Input:** `06-cited-draft.md`, `01-research.md`
**Output:** `articles/<slug>/07-seo.md` (metadata block + changes applied to a copy of the cited draft)
**Standards:** `engine/aeo.md`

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
14. **Schema** — JSON-LD: `Article` always; `FAQPage` only for genuinely standalone questions from the question themes; `HowTo` for step content.
15. **Fan-out coverage audit** — walk the outline's fan-out matrix row by row: every sub-question is answered in its planned home (or was explicitly rejected there). An unanswered mapped sub-question is a blocking failure.
16. **Competitor-parity gate** — diff the draft section-by-section against the top 3 ranking pages from 01: list every section/claim they have that we lack, and for each either (a) it's covered, (b) add it, or (c) reject it in writing with a reason ("cert-seeker content — wrong reader"). Then confirm the reverse: name what we have that none of them do (the gain element + page-1 gap). Output this as a short table — it's the evidence the article beats the SERP rather than joins it.
17. **Gain-element check** — the outline's declared gain element survived drafting and editing intact, in its assigned section. If it got diluted, restore it.

## Output format (deliverable #2 — per user directive 2026-06-12, exactly this and nothing more)

```
## Metadata
Title tag: …            (≤60 chars)
Meta description: …     (≤155 chars)
Slug: …
Funnel stage / category: …

## FAQ answers for schema
<the FAQPage Q/A pairs, publish-ready JSON-LD>

## Image specs
- [IMAGE 1] placement: <section> — spec: <what to show> — alt: <keyword-relevant alt>
- [IMAGE 2] …

## Changes to apply at stage 09
- <bullet per change — stage 09 applies these when assembling article-final.md>
```

Do NOT duplicate the full article text here.
