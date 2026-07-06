# Linking Standards

Funnel-stage direction lives in `engine/funnel.md`. **Counts and source-quality are governed by `brand/guidelines/linking_strategy_guidelines.md`** (the org standard): **2–4 external links per article (all stages), DR-50+ sources only, no competitor/SaaS links except the BOFU exception, and TOFU never links /demo, /pricing, signup, or trial pages.** This file covers HOW to link.

## Internal linking — the cluster system

1. **Topic clusters:** every article is either a **hub** (broad head-term page) or a **spoke** (subtopic). Stage 02 must name the cluster and the article's role in it. Spokes link to the hub; the hub links to every spoke.
2. **Anchor text:** descriptive — the anchor tells the reader exactly what they'll get. Vary phrasing across the article; prefer partial-match over repeated exact-match keyword anchors (repetition reads as over-optimization to engines and as spam to readers). Never "click here", "this article", or bare URLs.
3. **Placement = point of need.** A link sits where the reader hits the gap it fills, not in a "related posts" dump. First internal link within the first 25% of the article. One link target = one mention (don't re-link the same URL repeatedly).
4. **Reciprocity (orphan prevention):** a new page nobody links to is invisible. Stage 02 lists which EXISTING articles should add links TO the new one; stage 09 emits this as a publish-day TODO.
5. **Counts (governing spec):** internal-link caps by stage — TOFU 4–5, MOFU 5–7, BOFU 4–6. Placement quality beats count.

## External links — source standards

1. **Tiers:**
   - **T1 (prefer):** original research/studies, official docs, standards bodies, .gov/.edu, the primary source of an announcement
   - **T2 (acceptable):** recognized industry publications, named-expert content with evidence
   - **T3 (never link):** content farms, thin affiliate roundups, AI-spam pages, blogs citing blogs
2. **Chase the chain:** always link the ORIGIN of a stat, not the page that quoted it. If the origin can't be found, the stat doesn't go in the article.
3. **Freshness:** stats and market claims — prefer sources ≤2 years old; check publish/updated dates. Canonical evergreen sources (foundational studies, specs) may be older.
4. **Verification:** every external link is fetched and confirmed to (a) load, (b) actually say what we claim. Snippets lie; stage 06 enforces.
5. **Counts:** **2–4 external links per article, all funnel stages** (DR-50+ only; per `brand/guidelines/linking_strategy_guidelines.md`). BOFU may add a competitor's official homepage (one per competitor, `rel=nofollow`) under the guideline's BOFU exception.

## The link audit

Stage 06 appends a link audit table to its output (anchor → target → internal/external → funnel direction → tier). Stage 08 renders it in the preview footer; stage 09 blocks publish if counts or directions violate funnel rules.
