# SKILL 03: Outline

**Input:** `00-brief.md`, `01-research.md`, `01b-voc.md` (if present), `02-references.md`, `engine/templates/` (article-type skeletons), `examples/outlines/` if present
**Output:** `articles/<slug>/03-outline.md`
**Standards:** `engine/funnel.md`, `engine/aeo.md`

**Start from a template when one matches:** check `engine/templates/` for the article's type (definitional-comparison, how-to-improve-metric, survey-readiness-compliance, listicle, hub). If one fits, start from its skeleton — it encodes what already ranks for us — and adapt to this SERP. Deviating from a matching template is allowed with a stated reason; ignoring it isn't.

## Core principles

1. **BLUF** — every section opens with its most important idea, then examples and context.
2. **Thesis-driven** — write the working title first; every H2 must visibly support it. A header that doesn't is cut.
3. **Exhaustive** — covers the consensus map AND the chosen gaps from research. The gaps are the point; don't outline a remix of the SERP.
4. **Mutually exclusive** — no two sections answering the same question. Merge or cut overlaps.
5. **Funnel-matched** — structure serves the confirmed stage's job (`engine/funnel.md`): TOFU teaches one thing completely; MOFU builds an evaluation framework before any options; BOFU sequences proof → specifics → action.
6. **AEO-structured** (`engine/aeo.md`): question themes that deserve their own section become question H2s with a planned 40–60 word direct-answer block; the snippet/AI-Overview play from research gets an explicit target section; TOFU outlines place the quotable "X is …" definition right after the intro; articles >1,200 words open with a Key Takeaways block.
7. **Heading hierarchy planned, not improvised** — the outline must mark H3 subsections explicitly wherever a section contains named items (techniques, steps, criteria, FAQ questions): each named item ≳40 words becomes an `H3: <n>. <name>` in the outline, not a bold list item. FAQ questions are ALWAYS H3s. H4 only for genuine nesting under an H3 — never forced. An outline whose sections are all flat H2s with bold-text lists is a failed outline (learned 2026-06-12: articles 1–2 shipped H2-only and needed rework).
8. **GAIN GATE (hard rule — no outline is checkpoint-ready without it):** the outline must declare at least one **information-gain element** — something no ranking page has: a VoC quote/phrasing from `01b-voc.md` · product-derived data (scenario-library patterns) · a coined framework we name and own · an original mini-analysis ("we reviewed the top N ranking guides — X still show the retired domains") · a fresher primary-source read than page 1. "Well-structured synthesis of the same sources" fails the gate. Name the element and which section carries it.
9. **Fan-out coverage map** — copy the fan-out matrix from 01 and fill the "planned home" column: every sub-question maps to an H2/H3/FAQ or gets an explicit `reject: <why>`. An unmapped sub-question is an unfinished outline.

## Output format

```
# Working title
Thesis: <one sentence the whole article argues>
Funnel stage: <TOFU|MOFU|BOFU> | Snippet target: <section + format>
Template: <engine/templates/<type>.md or "none — <why>">
Gain element: <the thing no competitor has + which section carries it>
Fan-out coverage: <table — sub-question → home section/FAQ/reject>
Page-1 gap (the angle): <one sentence from 01>

## H2: <section — phrased as question if it maps to a question theme>
- Hook: <opening idea — the BLUF; for question H2s: the 40–60 word direct answer in brief>
- Key points: <2–4 bullets>
- Element: <table / interactive / numbered steps / example / framework — match the format engines extract; per `engine/aeo.md` rule 12 pick ONE render per unit (table = flat comparison data; interactive = many-item/step/quiz content) and note the choice here — never plan both for the same data>
- Links: <which planned links from 02 this section carries>
- Source: <research item or reference module this draws on>
- Words: <target>
```

End with: total word target, where the Key Takeaways block sits, and 2–3 title alternatives.

## Checks before saving

- Read `examples/outlines/` if non-empty and match their structural patterns.
- Honor user context from the brief over any rule above — flag conflicts rather than silently ignoring either.
- Every link from the 02 link plan has a home section; every section is self-contained enough to survive extraction alone.
