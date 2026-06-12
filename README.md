# Blog Articles Engine

A brand-agnostic content engine for producing SEO/AEO articles. Modeled on the Ahrefs blog-pipeline approach: every article moves through discrete stages, every stage saves its output, so you can always trace where quality went sideways and fix the responsible skill.

Every article is classified by funnel stage (**TOFU / MOFU / BOFU**) — confirmed against the live SERP — which sets its reader-value goal, internal/external linking strategy, and CTA depth (`engine/funnel.md`). All content follows answer-engine extractability standards (`engine/aeo.md`) so it can win featured snippets and AI citations, not just rankings.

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
| L2 | Checkpoints (**default**) | Pipeline pauses for your approval after Research (01) and Outline (03) |
| L3 | Full auto | "blog pipeline L3: <keyword>" → finished draft, no pauses |

## Folder map

```
engine/      config + master pipeline + standards (funnel, linking, AEO)
skills/      one skill file per stage — the actual processes
brand/       brand assets (EMPTY for now — add later; stages degrade gracefully)
examples/    articles & outlines you like — feeds voice and structure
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
07-seo.md          title, meta, slug, schema, FAQ
08-preview.html    browser-viewable preview
article-final.md   clean publish-ready markdown
article-final.docx publish-ready Word document
```

## Improving the engine

When an output disappoints: find the stage where it went wrong (read the intermediate files), edit that one skill file, re-run from that stage. Never patch the article by hand without also patching the skill — the engine should get better with every run.
