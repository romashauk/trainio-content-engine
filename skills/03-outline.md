# SKILL 03: Outline

**Input:** `00-brief.md`, `01-research.md`, `02-references.md`, `examples/outlines/` if present
**Output:** `articles/<slug>/03-outline.md`
**Standards:** `engine/funnel.md`, `engine/aeo.md`

## Core principles

1. **BLUF** — every section opens with its most important idea, then examples and context.
2. **Thesis-driven** — write the working title first; every H2 must visibly support it. A header that doesn't is cut.
3. **Exhaustive** — covers the consensus map AND the chosen gaps from research. The gaps are the point; don't outline a remix of the SERP.
4. **Mutually exclusive** — no two sections answering the same question. Merge or cut overlaps.
5. **Funnel-matched** — structure serves the confirmed stage's job (`engine/funnel.md`): TOFU teaches one thing completely; MOFU builds an evaluation framework before any options; BOFU sequences proof → specifics → action.
6. **AEO-structured** (`engine/aeo.md`): question themes that deserve their own section become question H2s with a planned 40–60 word direct-answer block; the snippet/AI-Overview play from research gets an explicit target section; TOFU outlines place the quotable "X is …" definition right after the intro; articles >1,200 words open with a Key Takeaways block.

## Output format

```
# Working title
Thesis: <one sentence the whole article argues>
Funnel stage: <TOFU|MOFU|BOFU> | Snippet target: <section + format>

## H2: <section — phrased as question if it maps to a question theme>
- Hook: <opening idea — the BLUF; for question H2s: the 40–60 word direct answer in brief>
- Key points: <2–4 bullets>
- Element: <table / numbered steps / example / framework — match the format engines extract>
- Links: <which planned links from 02 this section carries>
- Source: <research item or reference module this draws on>
- Words: <target>
```

End with: total word target, where the Key Takeaways block sits, and 2–3 title alternatives.

## Checks before saving

- Read `examples/outlines/` if non-empty and match their structural patterns.
- Honor user context from the brief over any rule above — flag conflicts rather than silently ignoring either.
- Every link from the 02 link plan has a home section; every section is self-contained enough to survive extraction alone.
