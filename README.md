# Blog Articles Engine

A brand-agnostic content engine for producing SEO/AEO articles. Modeled on the Ahrefs blog-pipeline approach: every article moves through discrete stages, every stage saves its output, so you can always trace where quality went sideways and fix the responsible skill.

Every article is classified by funnel stage (**TOFU / MOFU / BOFU**) — confirmed against the live SERP — which sets its reader-value goal, internal/external linking strategy, and CTA depth (`engine/funnel.md`). All content follows answer-engine extractability standards (`engine/aeo.md`) so it can win featured snippets and AI citations, not just rankings.

> **Publishing target: Sanity** (project Trainio, dataset `production`). Articles publish as **drafts** into Sanity via an **own Node script** (`engine/compile-article.js` → `engine/cover-generator/` push scripts with `@sanity/client` — not the Sanity MCP). The **block contract** in `engine/sanity-schema.md` defines valid output. Cross-repo build state lives in `HANDOFF.md` / `SANITY-ENGINE-UPGRADE-PLAN.md` in Roman's workspace (one level above this repo — not committed here).

> **Publishing note (team):** the push scripts in `engine/cover-generator/` read `SANITY_WRITE_TOKEN` from a `.env.local` one level **above** this repo (never committed) and currently use absolute paths from Roman's machine — publishing runs from his environment. Everything else (research → outline → draft → compile + lint) is machine-independent.

## How to run

Open this folder in Claude (Cowork or Claude Code) and say:

```
blog pipeline: <keyword>
context: <optional free-form direction — angle, points to cover, things to avoid>
```

Claude reads `engine/pipeline.md` and works through the stage skills in `skills/` in order.

## Run levels

| Level | Mode | How |
|-------|------|-----|
| L1 | Step mode | Trigger one skill at a time: "run stage 03 outline for <slug>" |
| L2 | Checkpoints (**default**) | Pipeline pauses for approval after Research (01), Outline (03), and the **final draft** (`article-final.md`) before compile/publish |
| L3 | Full auto | "blog pipeline L3: <keyword>" → runs to the **finished draft**, then stops for verification — **publishing always needs approval** |

## Folder map

```
engine/      config + master pipeline + standards (funnel, linking, AEO) + templates/ (article-type skeletons) + sanity-schema.md (block contract)
skills/      one skill file per stage — the actual processes (incl. 01b voice-of-customer mining)
brand/       brand assets (EMPTY for now — add later; stages degrade gracefully)
examples/    voice exemplars — our 3 best live articles; stage 05 reads these FIRST
articles/    one folder per article; all stage outputs live there
```

## Per-article outputs

Each article gets `articles/<slug>/` containing:

```
00-brief.md        intake: keyword, context, intent
01-research.md     keyword data, SERP & competitor analysis, gaps
02-references.md   own-content & brand references
03-outline.md      approved structure
04-annotations.md  product/CTA mention map
05-draft.md        full draft
05b-humanized.md   draft after AI-tell removal + voice pass
06-cited-draft.md  draft with verified claims + sources
07-seo.md          title, meta, slug, structured FAQ/HowTo data, image specs
article-final.md   clean publish-ready markdown (canonical human-readable artifact)
08-sanity.json     compiled Sanity document (validated against the block contract) — planned, stage 08
```
(Deprecated 2026-06-12: `08-preview.html` and `article-final.docx` are no longer produced — see `engine/config.md`.)

## Improving the engine

When an output disappoints: find the stage where it went wrong (read the intermediate files), edit that one skill file, re-run from that stage. Never patch the article by hand without also patching the skill — the engine should get better with every run.
