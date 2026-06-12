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
| 01 | `skills/01-research.md` | `01-research.md` |
| — | **L2 CHECKPOINT** — present research summary incl. confirmed funnel stage + snippet/AI-Overview play, wait for approval | |
| 02 | `skills/02-references.md` | `02-references.md` |
| 03 | `skills/03-outline.md` | `03-outline.md` |
| — | **L2 CHECKPOINT** — present outline, wait for approval | |
| 04 | `skills/04-annotation.md` | `04-annotations.md` |
| 05 | `skills/05-draft.md` | `05-draft.md` |
| 05b | `skills/05b-humanize.md` | `05b-humanized.md` |
| 06 | `skills/06-citations.md` | `06-cited-draft.md` |
| 07 | `skills/07-seo.md` | `07-seo.md` |
| 08 | `skills/08-preview.md` | `08-preview.html` |
| 09 | `skills/09-publish.md` | `article-final.md` + `.docx` |

6. At each checkpoint (L2 only): give a 5-line summary + the file path. Apply any feedback by editing the stage output, then continue. In L3, skip checkpoints but still save everything.
7. Finish with: final file paths, word count, funnel stage, link audit summary, reciprocal-links TODO, and the 3 weakest points of the article in your own judgment (be honest — this drives engine improvement).

## Re-runs

"Re-run from stage 05 for <slug>": version the existing outputs of stages ≥ 05 (rule 3 in config), then execute from that stage using existing earlier outputs.

## Failure behavior

A stage that can't complete (tool down, page unfetchable) writes what it has, marks `## INCOMPLETE: <reason>` at the top of its output, and the pipeline pauses and tells the user — even in L3.
