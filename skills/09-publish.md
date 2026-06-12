# SKILL 09: Publish formatting

**Input:** `07-seo.md`, `06-cited-draft.md` (link audit), `02-references.md` (reciprocal links)
**Output:** `articles/<slug>/article-final.md` + `articles/<slug>/article-final.docx`

## Process

1. **article-final.md** — clean publish-ready markdown:
   - Front-matter block: title, meta, slug, **funnel stage**, target keyword
   - Editorial comments (`<!-- DEVIATION -->`, claims ledger, changes list) stripped
   - `[IMAGE: …]`, `[CTA-SLOT: …]`, `[INTERNAL-LINK: …]` markers kept — they're production TODOs
2. **article-final.docx** — same content as Word (in Cowork, use the docx skill): Heading 1 title, proper heading styles, working hyperlinks, real tables; markers as highlighted text.
3. **Pre-flight checklist** — confirm each; report failures instead of silently shipping:
   - [ ] Title/meta/slug present and within limits
   - [ ] No `[CLAIM-CHECK]` tags remain
   - [ ] All external links load
   - [ ] **Link audit passes funnel rules** (`engine/funnel.md` counts & directions — from the 06 audit table)
   - [ ] **Every question H2 has its 40–60 word direct answer** (spot-check 3)
   - [ ] **AI-tell scan clean** — zero banned phrases from `skills/05b-humanize.md` survive in the final text
   - [ ] Schema JSON-LD present
   - [ ] No section under 50 words (orphan headers)
   - [ ] Word count within ±20% of outline target
   - [ ] Remaining markers counted (images: N, CTA slots: N, internal-link placeholders: N)
4. **Reciprocal-links TODO** — emit the list from `02-references.md` of existing articles that should now link to this one (article → suggested anchor → suggested section). Publish-day task; new pages without inbound internal links are orphans.
5. Report to user: both file paths, word count, funnel stage, marker counts, reciprocal-links TODO, and the pipeline's closing honest self-critique (per `engine/pipeline.md` step 7).
