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
6. **First 100 words** — primary keyword once, plainly.
7. **Keyword stuffing pass** — if density feels mechanical, cut instances. Under-optimized beats over-optimized.
8. **Images** — for each suggested spot: `[IMAGE: what to show — alt: <keyword-relevant alt text>]`.

## AEO checklist (verify against `engine/aeo.md`)

9. **Direct-answer audit** — every question H2 has its 40–60 word self-contained answer block. Count the words; fix violations.
10. **Definition check** — quotable "X is …" sentence present and exact (TOFU mandatory).
11. **Snippet play** — the target section from research matches the winning format (paragraph/list/table) and beats the incumbent on precision and freshness.
12. **Key Takeaways block** — present for articles >1,200 words, each bullet standalone.
13. **Extraction safety** — scan section openings for pronouns/back-references that break standalone extraction.
14. **Schema** — JSON-LD: `Article` always; `FAQPage` only for genuinely standalone questions from the question themes; `HowTo` for step content.

## Output format

```
## Metadata
Title: …
Meta: …
Slug: …
Funnel stage: …
Schema: <JSON-LD>

## Changes applied
- <bullet per change>

## Final SEO text
<full article with changes applied>
```
