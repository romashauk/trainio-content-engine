# Engine Config

Edit this file to change engine-wide behavior. Skills read it at the start of every run.

## Standards (read alongside this config)

- `engine/funnel.md` — TOFU/MOFU/BOFU: goals, formats, linking direction & counts, CTA depth ladder
- `engine/linking.md` — internal cluster system, anchor/placement rules, external source tiers
- `engine/aeo.md` — answer-engine extractability rules (incl. chunk self-containment, engineered quotables, terminology discipline), E-E-A-T signals, schema, SERP-feature targeting
- `engine/templates/` — proven article-type skeletons (definitional-comparison, how-to-improve-metric, survey-readiness-compliance, listicle, hub); stage 03 starts from a matching one
- **Information-gain rule:** every article must ship at least one element no competitor has (VoC quote via `skills/01b-voc.md`, product data, coined framework, original mini-analysis, fresher primary-source read) — enforced by stage 03's GAIN GATE and stage 07's gain-element check

## Identity

- **Site URL:** https://www.trainio.ai (sitemap: https://www.trainio.ai/sitemap.xml) — used by stage 02 References and stage 06 internal linking
- **Brand name:** Trainio
- **Product list:** `brand/products.md`
- **Style guide override:** `brand/style-guide.md` (overrides `skills/05-draft.md` defaults)
- **Site map / link targets:** `brand/site.md`

## Sanity (publish target)

The engine publishes to Sanity via an **own Node script** (Roman's directive — NOT the front-end repo, NOT the Sanity MCP): `engine/compile-article.js` compiles `article-final.md` → `08-sanity.json`, then a per-article script in `engine/cover-generator/` uploads assets and upserts the document with `@sanity/client` + `SANITY_WRITE_TOKEN` (from the project-root `.env.local`). The sandbox blocks `api.sanity.io`, so run those scripts with the sandbox disabled. Full field/block mapping: `engine/sanity-schema.md`. (Cross-repo build notes: `HANDOFF.md` in Roman's workspace, outside this repo.)

- **Project / dataset:** `n2w2n2d7` (Trainio) / `production`
- **Document type:** `post`; body is Portable Text (`blockContent`)
- **Author (default ref):** `HipUx4AkhoAVzOqaoIy12z` (Roman Shauk)
- **Categories (refs):** communication `lam0QrU1I74uWM1Y3m3Kdc` · de-escalation `lam0QrU1I74uWM1Y3m3LAW` · onboarding/retention `v2QPAS0EbzGFgyFjtWfLuf` · training-programs `HipUx4AkhoAVzOqaoIy1Pv`
- **Publish mode (hard rule):** create as **draft** (`drafts.<id>`); never publish live without explicit confirmation.
- **Assets (hard rule):** upload every generated image/embed-fallback to Sanity and reference it; no external hot-links.
- **JSON-LD:** do NOT hand-write it — the front-end generates Article/FAQPage/HowTo from the `faqs` and `howto` fields. Stage 07 fills those structured fields instead.

## Defaults

- **Run level:** L2 (checkpoints after stages 01, 03, and the **final draft** — `article-final.md`, before compile/publish)
- **Language:** English (US)
- **Audience:** decided per-article at intake; if unspecified, assume informed practitioners, not beginners
- **Final outputs (handoff deliverables — per user directive 2026-06-12):** `article-final.md` (front-matter metadata + body + link markers + image markers) and `07-seo.md` (title tag, meta description, FAQ answers for schema, image specs/alts). **Nothing on top of these** — no `.docx`, no `08-preview.html`. (`08-sanity.json` IS produced at stage 08 by `compile-article.js` — it's the compiled Sanity document for the push, not a human deliverable.) Intermediate stage files (00–06) still save per hard rule 1 (engine debuggability).
- **Article folder naming:** kebab-case slug of the primary keyword, e.g. `articles/keyword-opportunities/`

## Data sources for research (stage 01)

Full tool-by-tool procedure: **`skills/01-research.md`**. Account facts:

- **Ahrefs MCP** (primary). Default **country = `us`**. Call `doc` before a tool's first use; monetary fields are USD cents.
- **`trainio.ai` IS an Ahrefs project — `project_id 9983396`** (DR ≈ 1.4 → no link authority; win on low-KD / weak SERPs / long-tail / AEO+GEO, never head-on). GSC is connected but has **no data yet** (young) → use **Site Explorer** for own-site data until GSC populates; **Rank Tracker is empty** → add cluster target keywords after publishing (measurement).
- **Brand Radar (GEO)** may be gated on the "Lite" plan — try it; else read the AI Overview from `serp-overview`. Never block the pipeline on it.
- **Web search + page fetch** (always): competitor content + verifiable sources.
- Core endpoints: `keywords-explorer-overview` (volume/KD/traffic_potential/parent_topic/intents/serp_features), `keywords-explorer-matching-terms`/`related-terms`/`search-suggestions` (cluster), `serp-overview` (competitors, page_type=format, DR=authority wall, ai_overview/snippet/question features).
- If Ahrefs is unavailable, proceed web-only and note the gap in `01-research.md`.

## Hard rules (apply to every run)

1. Every stage MUST save its output file before the next stage starts. No exceptions — this is what makes the engine debuggable.
2. Never overwrite a previous stage's output when re-running a later stage.
3. If a stage re-runs, append `-v2`, `-v3` to the old file before writing the new one.
4. Never fabricate statistics, quotes, or sources. Unverifiable claims get flagged, not invented.
5. Brand folder empty? Skip brand-dependent steps with a one-line note in the output, never fail.
