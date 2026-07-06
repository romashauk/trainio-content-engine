# SKILL 09: Publish formatting

**Input:** `07-seo.md`, `06-cited-draft.md` (link audit), `02-references.md` (reciprocal links)
**Output:** `articles/<slug>/article-final.md` — the ONLY stage-09 deliverable (no .docx, no preview; user directive 2026-06-12). `07-seo.md` from stage 07 is the second and final handoff file.

## Process

1. **article-final.md** — clean publish-ready markdown:
   - Front-matter block: title, meta, slug, **funnel stage**, target keyword, suggested blog category
   - Editorial comments (`<!-- DEVIATION -->`, claims ledger, changes list) stripped
   - `[IMAGE: …]`, `[CTA-SLOT: …]`, `[INTERNAL-LINK: …]` markers kept — they're production TODOs
2. ~~article-final.docx~~ — REMOVED from the pipeline. Do not produce it.
3. **Pre-flight checklist** — confirm each; report failures instead of silently shipping:
   - [ ] Title/meta/slug present and within limits
   - [ ] No `[CLAIM-CHECK]` tags remain
   - [ ] All external links load
   - [ ] **Link audit passes the governing spec** (`brand/guidelines/linking_strategy_guidelines.md`): 2–4 external (DR-50+), internal within stage cap (TOFU 4–5 / MOFU 5–7 / BOFU 4–6), TOFU links no /demo or /pricing. `compile-article.js` prints these counts at stage 08.
   - [ ] **Every question H2 has its 40–60 word direct answer** (spot-check 3)
   - [ ] **Heading hierarchy present** — H3s where the outline specified them, FAQ questions as H3s, no level skipping; H2-only body = blocked
   - [ ] **AI-tell scan clean** — zero banned phrases from `skills/05b-humanize.md` survive in the final text
   - [ ] Schema JSON-LD present
   - [ ] No section under 50 words (orphan headers)
   - [ ] Word count within ±20% of outline target
   - [ ] Remaining markers counted (images: N, CTA slots: N, internal-link placeholders: N)
4. **Reciprocal-links TODO** — emit the list from `02-references.md` of existing articles that should now link to this one (article → suggested anchor → suggested section). Publish-day task; new pages without inbound internal links are orphans.
5. Report to user: both file paths, word count, funnel stage, marker counts, reciprocal-links TODO, and the pipeline's closing honest self-critique (per `engine/pipeline.md` step 7).
6. **STOP — final-draft verification (mandatory, every run level incl. L3).** Present `article-final.md` and wait for explicit approval. Do NOT compile, push, or publish until approved.
7. **Then compile & push** (full steps in `engine/pipeline.md` → "Compile & publish"): `node engine/compile-article.js articles/<slug>` → `08-sanity.json` — **confirm the compliance lint prints ✓** (fix + recompile if ⚠) — then the `engine/cover-generator/` own-script push as a **draft** (`drafts.<slug>`). Go live only on Roman's explicit approval. Not the Sanity MCP, not the front-end repo.
