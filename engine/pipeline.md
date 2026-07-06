# SKILL: Blog Pipeline (master)

Trigger phrases: "blog pipeline: <keyword>", "new article: <keyword>", "run the pipeline"

This skill only orchestrates. All substance lives in `skills/`. Work through the stages **in order**; never reorder or merge them.

## Procedure

1. Read `engine/config.md`, `engine/funnel.md`, `engine/linking.md`, `engine/aeo.md`.
2. Parse the trigger: extract **primary keyword** and any **context** lines. Context is a first-class input — carry it into every stage.
3. Determine run level: L3 if the user said "L3"/"full auto"; L1 if they named a single stage; otherwise **L2**.
4. Create `articles/<slug>/`. If it already exists, stop and ask — don't duplicate work for an already-covered keyword.
5. Execute stages by reading each skill file and following it exactly:

| Stage | Skill file | Output |
|-------|-----------|--------|
| 00 | `skills/00-intake.md` | `00-brief.md` |
| 01 | `skills/01-research.md` | `01-research.md` (incl. fan-out matrix + page-1 gap + cannibalization verdict) |
| 01b | `skills/01b-voc.md` — voice-of-customer mining from call transcripts (optional; degrades gracefully) | `01b-voc.md` |
| — | **L2 CHECKPOINT** — present research summary incl. confirmed funnel stage, snippet/AI-Overview play, the page-1 gap, and the planned gain element; wait for approval | |
| 02 | `skills/02-references.md` | `02-references.md` |
| 03 | `skills/03-outline.md` (start from `engine/templates/` when the article type matches) | `03-outline.md` (must pass the GAIN GATE + map the fan-out) |
| — | **L2 CHECKPOINT** — present outline incl. the declared gain element + fan-out coverage, wait for approval | |
| 04 | `skills/04-annotation.md` | `04-annotations.md` |
| 05 | `skills/05-draft.md` | `05-draft.md` |
| 05b | `skills/05b-humanize.md` | `05b-humanized.md` |
| 06 | `skills/06-citations.md` | `06-cited-draft.md` |
| 07 | `skills/07-seo.md` | `07-seo.md` (deliverable) |
| 09 | `skills/09-publish.md` | `article-final.md` (clean publish-ready markdown) |
| — | **L2 CHECKPOINT (final draft)** — present `article-final.md` for verification; wait for approval before compiling/publishing | |
| 08 | `engine/compile-article.js` — compile `article-final.md` → Sanity JSON; prints the link/length **compliance lint** (✓/⚠) | `08-sanity.json` |

6. At each checkpoint (L2 only): give a 5-line summary + the file path. Apply any feedback by editing the stage output, then continue. In L3, skip the 01/03 checkpoints but still save everything. **Exception — the final-draft checkpoint applies in EVERY run level (L3 included): the pipeline stops after `article-final.md` for verification and never compiles or publishes without explicit approval.**
7. Finish with: final file paths, word count, funnel stage, link audit summary, reciprocal-links TODO, and the 3 weakest points of the article in your own judgment (be honest — this drives engine improvement).

## Re-runs

"Re-run from stage 05 for <slug>": version the existing outputs of stages ≥ 05 (rule 3 in config), then execute from that stage using existing earlier outputs.

## Failure behavior

A stage that can't complete (tool down, page unfetchable) writes what it has, marks `## INCOMPLETE: <reason>` at the top of its output, and the pipeline pauses and tells the user — even in L3.

## Compile & publish (own-script flow — Roman's directive)

**Stop for verification first — mandatory in every run level.** Only after the final draft (`article-final.md`) is explicitly approved do you compile and push (note: 09 writes `article-final.md` first, then 08 compiles it):

1. **Compile (08):** `node engine/compile-article.js articles/<slug>` → `08-sanity.json`. Confirm the printed `links:` / compliance line is **✓** (external 2–4 DR-50+, internal within the stage cap, no TOFU `/demo`). If **⚠**, fix in `article-final.md` and recompile — never push a flagged article.
2. **Assets:** covers/thumbnails via **Nano Banana** (editorial photos, 16:9 + 1:1); interactive fallbacks via Playwright `#card` screenshot (deviceScaleFactor 2). **Infographic legibility spec (Roman, 2026-07-02):** design at the content-column width (`#card` ≈ 760px, not wider) so nothing downscales; body text ≥ 15px and titles ≥ 19px *at design size*; one short line per point — no paragraphs inside diagrams (long copy belongs in the article body); prefer stacked full-width rows over side-by-side columns (columns force small type); check the rendered PNG at 50% zoom — if you squint, it fails.
3. **Push:** a per-article script in `engine/cover-generator/` (`@sanity/client` + `SANITY_WRITE_TOKEN` from `.env.local`, **sandbox disabled** — `api.sanity.io` is blocked) uploads assets, resolves `htmlEmbed.fallbackImage`, sets `cover`/`thumbnail`/`cta`, and **`createOrReplace` the draft** (`drafts.<slug>`).
4. **Go-live (explicit approval only):** `createOrReplace` the published `_id` (strip `drafts.`), `delete` the draft, and append reciprocal `relatedPosts` to each cluster sibling.

This is the own Node script — **not the Sanity MCP and not the front-end repo's publisher.**
