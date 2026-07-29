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
6. **Fresh angle is in the outline, not improvised later** (`engine/funnel.md`): state the article's original angle on the title line and make at least one section carry it.
   - **TOFU:** a challenged assumption (with evidence), an original framework/taxonomy, a counter-intuitive position, or 2–3 findings synthesised into one insight.
   - **MOFU:** a usable framework/model/decision tree **plus** ≥1 industry misconception challenged. ("Why de-escalation training fails when it's designed as a module — and what replaces it", not "5 benefits of de-escalation training".)
   - **BOFU:** the honest decision frame (who should choose what); Trainio's placement follows the stage's format rule.
   The fresh angle is the **take**; the gain element (rule 8) is the **artifact**. An outline needs both.
7. **AEO-structured** (`engine/aeo.md`):
   - Question themes that deserve their own section become **question H2s** with a planned **40–60 word direct-answer block** right under the heading (BLUF), before expansion.
   - The snippet / AI-Overview play from `01-research.md` gets an explicit target section in the format that ranks (paragraph / list / table).
   - **Chunk sizing:** plan each section/sub-section as a **self-contained 75–225-word chunk** that opens with a direct statement and makes sense lifted out of the page. Mark the planned word count per section.
   - TOFU outlines place the quotable "X is …" definition right after the intro.
   - Articles >1,200 words open with a **Key takeaways** block (also a list-snippet target).
8. **Heading hierarchy planned, not improvised** — the outline must mark H3 subsections explicitly wherever a section contains named items (techniques, steps, criteria, FAQ questions): each named item ≳40 words becomes an `H3: <n>. <name>` in the outline, not a bold list item. H4 only for genuine nesting under an H3 — never forced. **H2 = Title Case; H3 = sentence case; numerals not words ("7 Ways", not "Seven Ways"); no emoji/bold/trailing punctuation in headings.** An outline whose sections are all flat H2s with bold-text lists is a failed outline (learned 2026-06-12: articles 1–2 shipped H2-only and needed rework).
9. **GAIN GATE (hard rule — no outline is checkpoint-ready without it):** the outline must declare at least one **information-gain element** — an artifact no ranking page has, not a take: a VoC quote/phrasing from `01b-voc.md` · product-derived data (scenario-library patterns) · a coined framework we name and own · an original mini-analysis ("we reviewed the top N ranking guides — X still cite the retired standard") · a fresher primary-source read than page 1. **"Well-structured synthesis of the same sources" fails the gate.** Name the element and which section carries it.
10. **Fan-out coverage map** — copy the fan-out matrix from 01 (plus any additions from `01b-voc.md`) and fill the "planned home" column: every sub-question maps to an H2, an H3, an inline answer, **one of the 4 FAQ slots**, or an explicit `reject: <why>`. **An unmapped sub-question is an unfinished outline.** The matrix is the selection mechanism for which 4 questions win the FAQ slots.
11. **Expert-quote slots are planned, not hoped for** (`engine/funnel.md`): mark `[QUOTE]` slots in the outline — **TOFU ≥1, MOFU ≥2** (MOFU: ≥1 practitioner/VoC voice + ≥1 external industry voice; `01b-voc.md` candidates are the first place to look), each with full attribution (name, title, org, year; VoC quotes stay anonymised per 01b's rules). Place each after the argument is set up, not as an opener. BOFU plans ≥1 social-proof slot.
12. **Trainio-mention budget is allocated in the outline** (`engine/funnel.md`): TOFU 0–1 (natural example only), MOFU 1–2 (illustrative), BOFU present-but-helpful. Mark which sections carry a mention so the draft doesn't over-pitch — and remember Trainio is a **practice layer, not an LMS**: no LMS framing, comparison, or vocabulary anywhere in the outline.
13. **Visuals are assigned per section, not added later.** Mark each section's visual: `[SCREENSHOT: <Competitor> | <url>]` for each competitor entry in BOFU listicles; `[INTERACTIVE: …]` where many-item/step/quiz content earns it (one per article, never beside a static twin of the same data); `[IMAGE]`/infographic where structure beats prose — infographics come from `engine/infographic-generator/` and must match an archetype in its README, not a new per-article visual language.

## FAQ (exactly 4 — maps to the `faqs` array)

End the body, then plan a **closing FAQ section of exactly 4 questions** — this is a hard count (`engine/sanity-schema.md`; the site renders the accordion AND the FAQPage JSON-LD from `faqs`). In the outline:

- List the 4 real-search-style questions (sentence case, question mark only, contractions) — selected via the fan-out matrix (principle 10): the 4 strongest sub-questions that don't already own an H2/H3, drawn from `01-research.md` Step 5 plus any objections/misconceptions from `01b-voc.md`.
- Each answer is 40–80 words, direct-answer first; primary keyword naturally in ≥1 answer; Trainio referenced in at most 2 of the 4 as an example; ≤1 CTA (final answer only).
- **Note in the outline that the FAQ heading must be literally `## FAQ`** — the compiler only populates `faqs[]` from that exact heading, and the questions become H3s under it.

## Output format

```
# Working title
Thesis: <one sentence the whole article argues>
Fresh angle: <the original take this article carries>
Page-1 gap (the angle): <one sentence from 01>
Gain element: <the artifact no competitor has + which section carries it>
Template: <engine/templates/<type>.md or "none — <why>">
Funnel stage: <TOFU|MOFU|BOFU> | Type-of-intent: <…> | Snippet target: <section + format>
Fan-out coverage: <table — sub-question → home (H2/H3/inline/FAQ slot 1–4) or reject: <why>>
Length: Tier <A|B|C> (from 01) → word_count target <n> — show the arithmetic (sections × chunk sizes, or listings × per-tier depth); hard cap 2,500. This <n> becomes the `word_count:` front-matter field the draft (±20%) and `engine/lint-article.js` enforce.
CTA destination: </solutions/<setting> — why this one> (per skills/04-annotation.md)

## H2: <Section In Title Case — phrased as a question if it maps to a question theme>
- Hook: <opening idea — the BLUF; for question H2s: the 40–60 word direct answer in brief>
- Key points: <2–4 bullets>
- Element: <table / interactive / numbered steps / example / framework — match the format engines extract; per `engine/aeo.md` rule 12 pick ONE render per unit (table = flat comparison data; interactive = many-item/step/quiz content) and note the choice here — never plan both for the same data>
- [QUOTE]: <which quote slot, if this section carries one>
- Trainio: <mention here? — only within the stage's cap>
- Links: <which planned links from 02 this section carries>
- Source: <research item or reference module this draws on>
- Visual: <[SCREENSHOT: name | url] per competitor in BOFU listicles; [INTERACTIVE: …]; [IMAGE]/infographic archetype — else "none">
- Words: <target — keep each chunk 75–225w>
```

End with: the **tier verdict + total word target and its arithmetic** (≤2,500), where the Key takeaways block sits, the **4 FAQ questions** (flagged as `faqs`-bound, not body content), and 2–3 title alternatives.

## Checks before saving

- Read `examples/outlines/` if non-empty and match their structural patterns.
- Honor user context from the brief over any rule above — flag conflicts rather than silently ignoring either.
- Every link from the 02 link plan has a home section; every section is a self-contained chunk that survives extraction alone.
- Quote slots meet the stage minimum; the fresh angle is visible in at least one section; the FAQ is exactly 4.
- The GAIN GATE passes: the gain element is named and a named section carries it — "well-structured synthesis of the same sources" fails.
- Every fan-out sub-question from 01 (+ 01b additions) is mapped to a home or explicitly rejected — an unmapped sub-question is an unfinished outline.
- Nothing in the outline positions Trainio as an LMS.
