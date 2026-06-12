# SKILL 02: References & link map

**Input:** `00-brief.md`, `01-research.md`, `brand/` folder
**Output:** `articles/<slug>/02-references.md`
**Standards:** `engine/linking.md`, `engine/funnel.md`

Purpose: anchor the new article in existing own content AND plan its linking before a word is drafted — links are strategy, not decoration.

## Process

1. Check `brand/site.md` for the site URL / published-article list.
   - **If absent (current state):** still produce the **link plan** (step 4) using placeholder targets — `[INTERNAL-LINK: <topic> — direction: <hub|lateral|down-funnel|up-funnel>]`. Note: `Brand assets not yet connected — targets are placeholders to be resolved when site.md exists.` Continue the pipeline; never fail.
2. If present: search the site (site: search + sitemap) for content on the keyword and parent topic. For each relevant piece: URL, coverage, unique reusable elements (frameworks, data, product use cases), relationship (links to us / we link to it / cannibalization risk).
3. **Cannibalization check:** if an existing page targets this exact keyword, stop the pipeline and tell the user — the right move may be an update, not a new article.
4. **Link plan** (the core output):
   - **Cluster position:** name the topic cluster; is this article the hub or a spoke?
   - **Outbound internal links:** specific targets with direction (hub / lateral / up-funnel / down-funnel), proposed anchor text, and which outline section should carry each — following the confirmed funnel stage's direction rules in `engine/funnel.md` and anchor rules in `engine/linking.md`.
   - **Reciprocal links (orphan prevention):** which EXISTING articles should add a link TO this one, with suggested anchor — emitted at stage 09 as a publish-day TODO.
   - **Down-funnel destination:** the ONE primary "next step" this article routes readers to (a MOFU comparison for TOFU pieces; conversion page for BOFU).
5. **Module list:** sections/ideas from existing content for stages 03 and 05 to incorporate.

## Quality bar

Every reference and link includes WHY — what reader need it serves at that point. A bare list of URLs is a failed output.
