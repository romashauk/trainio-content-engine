# SKILL 02: References & link map

**Input:** `00-brief.md`, `01-research.md`, `brand/blog-index.md`, `brand/site.md`
**Output:** `articles/<slug>/02-references.md`
**Standards:** `engine/linking.md`, `engine/funnel.md`, `brand/guidelines/linking_strategy_guidelines.md` (governing spec)

Purpose: anchor the new article in existing own content AND plan its linking before a word is drafted — links are strategy, not decoration.

## Process

1. **Read `brand/blog-index.md` first** — it is the source of truth for the live corpus (title · slug · funnel · intent · cluster · summary). `brand/site.md` carries the non-blog link targets: `/library` (+ `?audience=` deep links), `/custom-scenarios`, `/pricing`, and the seven `/solutions/<setting>` LPs.
2. For each relevant existing piece: URL, coverage, unique reusable elements (frameworks, data, scenario patterns), relationship (links to us / we link to it / cannibalization risk).
3. **Cannibalization check:** if an existing post in `blog-index.md` already targets this exact keyword, stop the pipeline and tell the user — the right move may be a refresh, not a new article.
4. **Link plan** (the core output):
   - **Cluster position:** name the topic cluster; is this article the hub or a spoke?
   - **Outbound internal links:** specific targets with direction (hub / lateral / up-funnel / down-funnel), proposed anchor text, and which outline section should carry each — following the confirmed funnel stage's direction rules in `engine/funnel.md` and anchor rules in `engine/linking.md`. Descriptive anchors only; never "click here"/"read more"/a bare URL.
   - **Reciprocal links (orphan prevention):** which EXISTING articles should add a link TO this one, with suggested anchor — emitted at stage 09 as a publish-day TODO and applied by safe-appending to each sibling's `relatedPosts`.
   - **Conversion destination:** the ONE `/solutions/<setting>` LP this article routes buying-intent readers to — **not `/demo` or `/free-trial`** (see `skills/04-annotation.md` → the CTA destination rule). Name the setting and why it matches. TOFU articles carry no conversion link at all — their next step is a MOFU sibling or `/library`.
5. **Module list:** sections/ideas from existing content for stages 03 and 05 to incorporate.

## Quality bar

Every reference and link includes WHY — what reader need it serves at that point. A bare list of URLs is a failed output.
