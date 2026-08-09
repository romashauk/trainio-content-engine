# AEO Standards (Answer Engine Optimization)

Goal: be the page that featured snippets, AI Overviews, and AI assistants quote. AEO is SEO with stricter extractability — same fundamentals, higher precision.

## Extractability rules (applied in 03 outline + 05 draft)

1. **Direct-answer blocks:** every question-formed H2 is immediately followed by a 40–60 word self-contained answer. Expansion comes after. This is BLUF, enforced to the word count.
2. **Self-contained sections:** every section must survive being extracted alone — no "as mentioned above", no opening pronouns pointing outside the section; restate the subject noun at section start.
3. **Quotable definitions:** head terms get one exact-sentence definitions in the pattern "X is …" — no hedging, placed immediately after the H1 (TOFU) or the relevant H2. This is the sentence engines lift.
4. **Inline attribution:** stats follow the pattern "According to <named source> (<year>), <stat>". Engines preferentially cite pages that cite.
5. **Structure wins extraction:** short steps (≲25 words each) → numbered lists; substantial named items (techniques, steps, criteria with real explanation) → numbered H3 subheadings ("1. <name>") each followed by a paragraph — heading-based items win list snippets AND give answer engines anchor points; comparisons → tables; criteria → bullets. FAQ questions are always H3 headings, not bold text (FAQPage schema + heading anchors must agree). If a snippet/AI Overview already shows a format for this query (researched in 01), match that format and beat it on precision and freshness.
6. **Key takeaways block:** articles >1,200 words open with a 3–5 bullet summary (also targets list snippets).
7. **Question H2s where natural:** mirror PAA/question-theme phrasing in headers — but never force a question where a statement reads better. FAQ H3s mirror the PAA phrasing **exactly** — retrieval matches on wording.
8. **Chunk self-containment (retrieval reality):** AI systems retrieve and cite *sections*, not pages. Every H2 section must read correctly in isolation: restate the topic entity by name in the section's first sentence (never "it/this approach/the survey" carrying over from the previous section), and don't split one idea across two sections. A chunk that needs context never gets cited.
9. **One engineered quotable per major section:** each substantive H2 contains one standalone sentence built to be lifted verbatim — a definition, a number with attribution, or the framework's one-line claim. Where natural, the brand or framework name sits in the same sentence (that's how citations carry attribution).
10. **Terminology discipline:** pick ONE canonical term per concept and use it article-wide (choose the highest-volume phrasing from research). Synonym drift ("patient experience" ↔ "care experience" ↔ "PX") weakens retrieval matching; vary the surrounding prose, not the entity name.
11. **Numbers over adjectives:** wherever a verified figure exists, use it instead of an intensity word ("cut turnover 12%" not "significantly reduced turnover"), date-stamped inline. Engines extract and prefer concrete, attributed figures.
12. **One render per content unit — and interactives stay in the mix (Roman, 2026-07-02):** the same data never appears twice on a page in two formats (a table next to an explorer of the same rows was the flagged failure). But the fix is a *choice*, not a table default. Per content unit, pick ONE render:
    - **Table** when the unit is flat reference/comparison data whose value is side-by-side scanning and AI-citability.
    - **Interactive** when the unit benefits from one-at-a-time reading (many items, per-item depth, step explorers, pickers, quizzes/self-tests). Deep prose (H3 runs, step sections) may coexist with a compact interactive *selector* of the same items — that's navigation, not duplication; an adjacent identical table may not.
    Vary the choice across articles — some pages carry the table, others the interactive; aim for one interactive per article where a natural unit exists (a Trainio signature). Interactives always get a `fallbackImage` (crawlers/no-JS), and if the interactive is the only render of load-bearing facts, those facts must also surface in the section's prose.

    **The "compact selector" exception is NARROW — read this before invoking it (Roman, 2026-07-14).** It permits a *navigational* element: item names and a one-line label, nothing more. The moment the interactive (or an infographic) carries the same *substance* as the prose — the same explanations, the same scripts, the same failure modes — it is duplication, and it ships as a visible duplicate section on the page. This exact failure shipped in the SPIKES draft: a six-step explorer that reproduced the six H3 sections verbatim, plus an infographic that restated the three "What breaks it" lines. Roman: *"you just duplicated the section… you should never do this."*
    **The test (apply it, don't reason around it):** *could a reader skip the prose entirely and lose nothing?* If yes, it's duplication — cut one, or change the interactive to a unit whose content exists nowhere else (a self-test on new scenarios, a calculator, a diagnostic). "It's navigation" is not a defense once the panel holds real content.

## Authority signals (E-E-A-T)

- First-hand evidence beats paraphrase: real examples, numbers, tests, screenshots (`[IMAGE: …]` markers).
- When brand assets exist, write from experience ("we tested", "in our data") — answer engines weight demonstrated experience.
- Generous T1/T2 outbound citations (see `linking.md`) mark the page as a researcher, not a remixer.

## Schema (applied in 07)

- `Article` always; `FAQPage` only for genuinely standalone questions; `HowTo` for step content. JSON-LD.

## SERP-feature targeting (researched in 01, verified in 09)

- **Featured snippet present?** Record its format + current holder; our matching block must be more precise, fresher, better-sourced.
- **AI Overview present?** Record which sources it cites and what they share (format, attribution style, recency) — emulate the citable pattern, don't copy the text.
