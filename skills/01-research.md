# SKILL 01: Research

**Input:** `00-brief.md`
**Output:** `articles/<slug>/01-research.md` — the master research report that anchors everything downstream
**Standards:** `engine/funnel.md`, `engine/aeo.md`

## Part A — Keyword data (Ahrefs MCP; skip gracefully if unavailable)

1. Keyword overview: volume, difficulty, parent topic.
2. Related + matching terms sharing the parent topic. Keep only terms matching the article's intent; list discarded ones with a one-word reason.
3. Questions report → group into 3–6 **question themes**. Note which themes are question-H2 candidates (AEO rule 7) vs. inline answers. Never paste raw FAQ spam.
4. SERP overview: what content types rank, estimated traffic, weak spots (forums/thin pages ranking = opportunity).

## Part B — SERP features & funnel confirmation

1. **Confirm the funnel stage.** Compare the brief's hypothesis against what actually ranks (explainers → TOFU; comparisons/listicles → MOFU; product pages/reviews/docs → BOFU). The SERP wins conflicts; record the confirmed stage and reasoning.
2. **Featured snippet:** present? Record holder, format (paragraph/list/table), and its exact text — stage 03 must target this format, stage 05 must beat it.
3. **AI Overview:** present? Record which sources it cites and what those pages share (structure, attribution style, recency).
4. **People Also Ask:** capture the questions; merge into the question themes from A.3.

## Part C — Competitor content analysis (always)

1. Web-search the primary keyword; take the top 5–8 organic results.
2. Fetch each page. For each: title, H2/H3 skeleton, 3–5 sentence summary, anything unique (data, framework, example, tool), and outbound-link behavior (who do they cite? what do they leave unsourced?).
3. Cross-reference into a **consensus map**: topics covered by most results (table: topic × which results cover it).
4. **Gap analysis — the information-gain step.** What's missing or weak across ALL results that would serve the reader: missing subtopics, outdated/secondhand data we can source better, absent examples, unanswered question themes. This list is what makes our article better than the SERP, not a remix of it.

## Part D — Funnel-specific research goals

Run the lens matching the confirmed stage:

- **TOFU:** collect the consensus definition + where competitors' definitions disagree or hedge (our quotable definition must be sharper); common misconceptions; the concept's "why now".
- **MOFU:** extract the evaluation criteria every ranking page uses (the consensus criteria set); options mentioned across all results; decision factors readers need that NO result covers; real pricing/benchmark sources.
- **BOFU:** collect objections and risks raised anywhere (reviews, forums, PAA); proof types that rank (case studies? benchmarks?); implementation specifics competitors gloss over.

## Part E — Verdict

- **Confirmed funnel stage + search intent** (corrections to the brief noted)
- **Recommended content type & angle** — one paragraph, honoring user context above SERP consensus if they conflict (note the conflict)
- **Snippet/AI-Overview play** — which SERP feature we're targeting and with what format
- **Target length** — based on what ranks, not a fixed number

## Quality bar

Another writer could outline the article from this report alone. If a page can't be fetched, note it and move on; 4 analyzed pages beat 8 skimmed ones.
