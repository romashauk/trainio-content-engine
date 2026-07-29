# SKILL 05: Draft

**Input:** `03-outline.md`, `04-annotations.md`, `01-research.md` (facts + quotes), `01b-voc.md` (if present), `brand/style-guide.md`, `brand/products.md`, `examples/` if present
**Output:** `articles/<slug>/05-draft.md`
**Standards:** `engine/aeo.md`, `engine/funnel.md`, `brand/style-guide.md`. Canonical: `brand/guidelines/content_guidelines.md`, `brand/guidelines/product_positioning.md`, `brand/guidelines/linking_strategy_guidelines.md` — the guideline wins on any conflict.

Write the full article to the outline, in Trainio's voice, optimised for answer engines. This is a draft, not the publish step — the output is markdown with markers; stage 06 verifies links/facts, stage 09 assembles `article-final.md`, and stage 08 compiles it.

## Voice

1. If `examples/articles/` has samples: read them FIRST and infer voice from them — rhythm, sentence length, person, judgement. Real samples beat rules.
2. `brand/style-guide.md` is the source of truth for voice; it overrides the defaults below.
3. Write like a clinical educator / L&D lead talking to a peer — direct, professional, specific. **US English. Contractions throughout** ("we're", "it's", "you'll", "don't"). Plain words over jargon; concrete over abstract — every claim gets an example, number, or named case. No filler openers, no fluffy conclusions. Write to pass stage 05b's AI-tell scan on the first try (its banned list applies here too) — 05b is the safety net, not an excuse.
4. **Funnel register:** TOFU = patient teacher (assume the reader is problem-aware, not solution-aware; define a term before using it). MOFU = evenhanded evaluator (the reader must feel you'd tell them if another approach were better). BOFU = operator, helpful first (specifics, numbers, honest fit — zero throat-clearing; lead with the reader's answer, not the pitch).

## First-person voice (MANDATORY)

1. **≥1–2 first-person anchors per major section.** Use "I" for personal observations/evaluations ("I'd start with the front desk, not the clinical floor, because…"); "we" when speaking for Trainio ("in the scenarios teams build most, de-escalation outnumbers everything else"). Presence and perspective, not memoir — don't overuse.
2. **Named-author byline** is required. Carry the author from `00`/`04` into the front matter so stage 08 stamps the correct `author` reference. No anonymous articles.

## Keyword placement (from `engine/aeo.md` — 01 sets the targets, this stage enforces)

1. **Primary keyword:** exact match in the **title**, in the **first 100 words**, in the **last 100 words**, and in **≥1 H2/H3**. Density **0.8–1.2%** across the body — never stuff.
2. **Secondary keywords (3–7) + natural LSI variants** roughly every 150–250 words.
3. The **first 2–3 sentences answer the primary query directly** — no warm-up.

## Structure rules

1. **Intro = 2–3 sentences**, problem + payoff. State the reader's problem and what they'll be able to do after reading. No warm-up, no "importance of" preamble, no banned opener. TOFU articles place the quotable "X is …" definition immediately after the intro.
2. **Inverted pyramid / BLUF** per section: answer first, explanation second, nuance third.
3. **Always explain what AND why** — never an instruction without the reason it works (not just "run the scenario twice" but why the second run is where the behaviour actually changes).
4. Follow the outline's hooks, link assignments, and word targets (±20% of the `word_count` target; hard cap 2,500). Deviating requires a `<!-- DEVIATION: reason -->` comment.
5. **Insert annotations from `04-annotations.md` at their marked points**, framed as use cases (outcome → mechanism), never as ads. Respect the stage mention cap exactly. Place expert quotes where `04` mapped them, after the argument is set up, each followed by 1–2 sentences tying it back. Keep `[CTA-SLOT: …]` markers **verbatim** at the annotated depth/position.
6. Tables / numbered steps / lists exactly where the outline calls for them; prose everywhere else. **One render per content unit** (`engine/aeo.md` rule 12) — the same data never appears twice in two formats. Pick one per unit: table (flat comparison/citable data), interactive block (many-item/step/quiz content), or prose list. Never place an interactive next to a static twin of the same data.
7. **Heading hierarchy:** render the outline's headings as real markdown — H2 = `##` (Title Case), H3 = `###` (sentence case), never skip levels, H4 only under an H3 with genuine sub-structure. Numerals not words ("7 Ways", not "Seven Ways"). No emoji, bold, or trailing punctuation in headings. Substantial named items (steps, techniques, criteria ≳40 words each) become **numbered H3s** ("### 1. <name>") + a paragraph — NOT bold-text list items. Short items (≲25 words) stay as numbered/bulleted lists.

## Formatting the reviewer actually checks (hard rule)

Roman reviews rendered output visually and reads cramped formatting as low-quality. Bake this in here, not as a post-publish fix.

1. **Labeled verdicts and callouts get their own row.** `**Best for:** …` and `**Where it's weaker:** …` (or any bold-led label) each become their own bold-led paragraph with a blank line between — never crammed inline at the end of a prose paragraph, never a tight two-bullet pair.
2. **Use real bulleted lists for genuine enumerations** — category/type lists, decision paths, criteria. Each item `**Label** — one line`. Blank line before and after the list so it breathes.
3. **Give things space.** Prefer new rows and whitespace over dense blocks.
4. **Link Trainio's own brand name** to `https://www.trainio.ai` for parity wherever competitors' names are linked.

## Product mentions & honest claims

1. Mention Trainio **only at the points `04-annotations.md` marked**, never beyond the stage cap (TOFU 0–1, MOFU 1–2, BOFU present-but-helpful — `engine/funnel.md`). Education dominates; the product is the example, not the headline.
2. **Trainio is a practice layer, NOT an LMS.** Never position, describe, or compare it as an LMS, training platform, or system of record — that's a different product's lane. Frame the contrast without the word "LMS" where possible: "compliance modules", "completion tracking", "your existing training system".
3. **Lead with the outcome, explain with the activity** (`brand/products.md`): the message is what the practice prevents — complaints, incidents, first-90-day turnover, survey findings, lost clients — and the simulator is how. Positioning is reader-adaptive: match the ICP from `00-brief.md` (behavioral health, senior living, patient access, home care/hospice, dental, pharmacy), never a generic "healthcare teams" default when the article is setting-specific.
4. **Feature bullets are reader-selected and crisp:** write only the 4–5 capabilities from `04-annotations.md`'s feature shortlist, each benefit-first in ≤~25 words — what the reader gets, then the mechanism in plain words. No plumbing (SSO, API, file formats) unless the article is about that.
5. **Acknowledge real limitations** where the section invites it — Trainio is practice, not curriculum: it doesn't replace clinical training, competency sign-off, or your existing training system, and **HIPAA BAAs/SSO/HRIS are Enterprise-only** (never claim them for every plan). Balanced converts better than a pitch.
6. Use only **sourced, dated figures**. Trainio has no call-recording corpus of its own — never present an invented number as a Trainio finding.

## AEO writing rules (from `engine/aeo.md` — enforced, not optional)

1. **Chunk sizing:** write in **75–225 word self-contained chunks**, each answering one subtopic and opening with a direct statement. A chunk must make sense lifted out of the page.
2. **Direct-answer blocks:** every question-formed H2/H3 is immediately followed by a **40–60 word self-contained direct answer** before any expansion. BLUF.
3. **Self-contained sections:** no "as mentioned above"; restate the subject noun at the section start; no opening pronouns pointing outside the section.
4. **Quotable definition** for each head term — one exact "X is …" sentence, no hedging.
5. Stats use **inline attribution**: "According to <named source> (<year>), <stat>". **Numbers over adjectives** wherever a verified figure exists, date-stamped inline (aeo rule 11).
6. **One engineered quotable per major H2** (aeo rule 9) — one standalone sentence built to be lifted verbatim: a definition, a number with attribution, or the framework's one-line claim. Respect the stage mention cap: in TOFU the quotable carries the framework name, not Trainio.
7. **Terminology discipline** (aeo rule 10) — ONE canonical term per concept, article-wide (highest-volume phrasing from 01); no drift between "roleplay"/"simulation"/"practice". Vary the surrounding prose, never the entity name.
8. Write the **Key takeaways** block (if outlined) LAST, from the finished draft — 3–5 bullets, each a complete standalone claim. Structure: Intro → Key takeaways → Body → FAQ (the FAQ is built in stage 07, not here).

## Concreteness quota (hard rule)

Every H2 section must contain at least one **artifact**: a verified number, a worked example, a script line ("say: …"), a settings-level walkthrough, or a named case/framework/standard. A section that is only advice ("communicate clearly, build trust") is a failed section — make it concrete or cut it. The **gain element** declared in the outline (the concrete artifact no competitor has — distinct from the fresh angle, which is the take) must actually appear in its assigned section, verbatim where it's a quote.

## Link & asset markers (keep verbatim — `engine/sanity-schema.md` contract)

Emit markers exactly as below so stage 06 resolves/verifies and stage 08 compiles them. Do not write raw URLs for internal targets.

**Every marker must sit ALONE on its own line.** The compiler only strips a marker at line start — a marker placed inline at the end of a paragraph renders as literal text on the live page. After compiling, check `markers skipped` in the output is non-zero for each marker type you used.

- **Internal link:** `[INTERNAL-LINK: <descriptive anchor> → <slug-or-path>]` — placement at the point of need; first internal link within the first 25% of the article; descriptive anchors only (never "click here"/"read more"/bare URL); counts/directions per the stage row in `engine/funnel.md`. Stage 06 resolves the slug against `brand/blog-index.md` and `brand/site.md`.
- **External link:** standard markdown `[anchor](https://…)` to a DR50+ approved source (2–4 total, all stages). Chase the stat to its origin. Stage 06 verifies it loads and says what we claim.
- **Image / infographic:** `[IMAGE: <what the image shows> | alt: <keyword-relevant alt text>]` — at least one real-world example/visual per major section where it helps. Infographics are built from `engine/infographic-generator/` (read its README — the archetype list and the design law) and referenced with this same marker; stage 09/publish renders and uploads the asset.
- **Interactive block:** `[INTERACTIVE: file=<name>.html | fallback=<img> | alt: … | title: …]` — the HTML fragment lives in `articles/<slug>/interactives/`. One per article where it earns its place; never alongside a static twin of the same data.
- **Video:** `[VIDEO: url=<youtube-url> | title: …]` — the native `youtube` block, placed right after the Key-takeaways callout.
- **Competitor screenshot (BOFU listicles/comparisons):** `[SCREENSHOT: <Competitor name> | <official URL>]` under each competitor's heading — one per competitor. Competitors only, never for Trainio.
- **CTA:** `[CTA-SLOT: …]` exactly as written by stage 04.

## Facts discipline (config hard rule)

Every number, stat, or external claim is either pulled from `01-research.md` (with its source) or tagged `[CLAIM-CHECK]` for stage 06 to verify or cut. Quotes come from `01-research.md` / `01b-voc.md` / `04-annotations.md` with full attribution. **Never invent a statistic, customer name, quote, or result to make a sentence stronger.**

## Front matter

Open the draft with front matter stages 09/08 will read: `title`, `meta`, `slug`, `funnel_stage`, `target_keyword`, `secondary_keywords`, `category`, `cta`, **`word_count`** (the §Length tier target — `engine/lint-article.js` checks the body against ±20%), and `type_of_intent` for BOFU listicles. Keep values consistent with `00-brief.md` / `01-research.md`.

## Quality bar

Read the draft start to finish before saving. Apply the funnel stage's reader-value test from `engine/funnel.md` honestly — if it fails, fix the draft, not the test. Then confirm: primary keyword in title + first 100w + last 100w + ≥1 heading (density 0.8–1.2%); ≥1–2 first-person anchors per major section and a named byline; every question heading has a 40–60w direct answer; chunks are 75–225 words and self-contained; every H2 carries its engineered quotable and ≥1 concrete artifact; one canonical term per concept article-wide; Trainio mentions ≤ stage cap, framed outcome-first, and never as an LMS; labeled verdicts on their own spaced rows; expert-quote minimum met; no banned words/openers/structures; all markers verbatim and alone on their own lines. If any paragraph could be deleted without the reader losing anything, delete it.

### Example — Trainio draft moves

- **Question heading + direct answer (TOFU):** `### What is de-escalation training?` → "De-escalation training teaches staff to recognise escalating behaviour early and respond in a way that lowers the temperature instead of raising it. Most programs stop at the theory; the skill only transfers when someone has rehearsed the actual words out loud, under pressure, before the real conversation." (≈45 words, then expand.)
- **First-person anchor (MOFU):** "I'd start with whoever takes the first version of the complaint — usually the front desk — because that's where most escalations are still recoverable."
- **Outcome-first product mention (MOFU, within cap):** "If the gap is rehearsal rather than policy, [Trainio](https://www.trainio.ai) lets staff run the conversation by voice with an AI persona and get rubric feedback the same session [INTERNAL-LINK: browse the scenario library → /library]."
- **Honest limitation (BOFU):** "Practice doesn't replace clinical training or competency sign-off — it's the rehearsal layer in front of them. And if you need a signed HIPAA BAA, that's the Enterprise plan, not Team."
