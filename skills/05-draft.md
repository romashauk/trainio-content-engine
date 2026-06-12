# SKILL 05: Draft

**Input:** `03-outline.md`, `04-annotations.md`, `01-research.md` (facts), `brand/style-guide.md` + `examples/` if present
**Output:** `articles/<slug>/05-draft.md`
**Standards:** `engine/aeo.md`, `engine/funnel.md`

## Voice

1. If `examples/articles/` has samples: read them FIRST and infer voice from them — rhythm, sentence length, person, humor level. Real samples beat rules.
2. `brand/style-guide.md` overrides the defaults below when present.
3. Defaults: second person, active voice, confident not hypey; short paragraphs (≤3 sentences); plain words over jargon; concrete over abstract — every claim gets an example, number, or named case; no filler openers, no fluffy conclusions. Write to pass stage 05b's AI-tell scan on the first try (its banned list applies here too) — 05b is the safety net, not an excuse.
4. **Funnel register:** TOFU = patient teacher (assume zero category knowledge, define before using any term); MOFU = evenhanded evaluator (the reader must feel you'd tell them if an alternative were better); BOFU = operator (specifics, numbers, steps — zero throat-clearing).

## Structure rules

1. **Intro = PAS** (Problem → Agitate → Solution) in ≤120 words, ending with what the reader will be able to do after reading. TOFU articles place the quotable "X is …" definition immediately after.
2. **Inverted pyramid** per section: answer first, explanation second, nuance third.
3. **Always explain what AND why** — never an instruction without the reason it works.
4. Follow the outline's hooks, link assignments, and word targets (±20%). Deviating requires a `<!-- DEVIATION: reason -->` comment.
5. Insert annotations from 04 at their marked points, framed as use cases; keep `[CTA-SLOT: …]` markers verbatim where products are TBD. Insert the outline's link placements as `[LINK: anchor → target]` markers for stage 06 to resolve and verify.
6. Tables/numbered steps/lists exactly where the outline calls for them; prose everywhere else.

## AEO writing rules (from `engine/aeo.md` — enforced, not optional)

1. Every question H2 is followed by a **40–60 word self-contained direct answer** before any expansion.
2. Sections survive extraction alone: no "as mentioned above", no opening pronouns pointing outside the section — restate the subject noun.
3. Stats use inline attribution: "According to <source> (<year>), <stat>".
4. Write the Key Takeaways block (if outlined) LAST, from the finished draft — 3–5 bullets, each a complete standalone claim.

## Facts discipline

Every number, stat, or external claim is either pulled from `01-research.md` (with its source) or tagged `[CLAIM-CHECK]` for stage 06. **Never invent a statistic to make a sentence stronger.**

## Quality bar

Read the draft start to finish before saving. Apply the funnel stage's reader-value test from `engine/funnel.md` honestly — if the draft fails it, fix the draft before saving. If any paragraph could be deleted without the reader losing anything, delete it.
