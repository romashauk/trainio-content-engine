# Engine Config

Edit this file to change engine-wide behavior. Skills read it at the start of every run.

## Standards (read alongside this config)

- `engine/funnel.md` — TOFU/MOFU/BOFU: goals, formats, linking direction & counts, CTA depth ladder
- `engine/linking.md` — internal cluster system, anchor/placement rules, external source tiers
- `engine/aeo.md` — answer-engine extractability rules, E-E-A-T signals, schema, SERP-feature targeting

## Identity (fill in when brand is connected)

- **Site URL:** TBD — set when brand assets are added (used by stage 02 References and stage 06 internal linking)
- **Brand name:** TBD
- **Product list:** `brand/products.md` (does not exist yet — stages 02 and 04 degrade gracefully)
- **Style guide override:** `brand/style-guide.md` (optional; until it exists, `skills/05-draft.md` defaults apply)

## Defaults

- **Run level:** L2 (checkpoints after stages 01 and 03)
- **Language:** English (US)
- **Audience:** decided per-article at intake; if unspecified, assume informed practitioners, not beginners
- **Final outputs:** `article-final.md` + `article-final.docx`
- **Article folder naming:** kebab-case slug of the primary keyword, e.g. `articles/keyword-opportunities/`

## Data sources for research (stage 01)

1. **Ahrefs MCP** (primary): keyword overview, related/matching terms, SERP overview, questions
2. **Web search + page fetch** (always): top-ranking content analysis
3. If Ahrefs MCP is unavailable, proceed with web-only and note the gap in `01-research.md`

## Hard rules (apply to every run)

1. Every stage MUST save its output file before the next stage starts. No exceptions — this is what makes the engine debuggable.
2. Never overwrite a previous stage's output when re-running a later stage.
3. If a stage re-runs, append `-v2`, `-v3` to the old file before writing the new one.
4. Never fabricate statistics, quotes, or sources. Unverifiable claims get flagged, not invented.
5. Brand folder empty? Skip brand-dependent steps with a one-line note in the output, never fail.
