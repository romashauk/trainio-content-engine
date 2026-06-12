# AEO Standards (Answer Engine Optimization)

Goal: be the page that featured snippets, AI Overviews, and AI assistants quote. AEO is SEO with stricter extractability — same fundamentals, higher precision.

## Extractability rules (applied in 03 outline + 05 draft)

1. **Direct-answer blocks:** every question-formed H2 is immediately followed by a 40–60 word self-contained answer. Expansion comes after. This is BLUF, enforced to the word count.
2. **Self-contained sections:** every section must survive being extracted alone — no "as mentioned above", no opening pronouns pointing outside the section; restate the subject noun at section start.
3. **Quotable definitions:** head terms get one exact-sentence definitions in the pattern "X is …" — no hedging, placed immediately after the H1 (TOFU) or the relevant H2. This is the sentence engines lift.
4. **Inline attribution:** stats follow the pattern "According to <named source> (<year>), <stat>". Engines preferentially cite pages that cite.
5. **Structure wins extraction:** steps → numbered lists; comparisons → tables; criteria → bullets. If a snippet/AI Overview already shows a format for this query (researched in 01), match that format and beat it on precision and freshness.
6. **Key takeaways block:** articles >1,200 words open with a 3–5 bullet summary (also targets list snippets).
7. **Question H2s where natural:** mirror PAA/question-theme phrasing in headers — but never force a question where a statement reads better.

## Authority signals (E-E-A-T)

- First-hand evidence beats paraphrase: real examples, numbers, tests, screenshots (`[IMAGE: …]` markers).
- When brand assets exist, write from experience ("we tested", "in our data") — answer engines weight demonstrated experience.
- Generous T1/T2 outbound citations (see `linking.md`) mark the page as a researcher, not a remixer.

## Schema (applied in 07)

- `Article` always; `FAQPage` only for genuinely standalone questions; `HowTo` for step content. JSON-LD.

## SERP-feature targeting (researched in 01, verified in 09)

- **Featured snippet present?** Record its format + current holder; our matching block must be more precise, fresher, better-sourced.
- **AI Overview present?** Record which sources it cites and what they share (format, attribution style, recency) — emulate the citable pattern, don't copy the text.
