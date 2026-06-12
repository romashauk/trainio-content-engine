# Funnel Standards (TOFU / MOFU / BOFU)

Every article gets a funnel stage: hypothesized at intake (00), **confirmed by the SERP at research (01)** — what Google ranks reveals what readers at this query actually want. The stage changes the article's goal, format, linking, and CTAs. When in doubt, the SERP decides.

## TOFU — Learn
*Queries: "what is X", "how does X work", "X guide", concepts, definitions*

- **Reader state:** problem-aware, not solution-aware. May not know the product category exists.
- **Job of the article:** teach one thing completely. Build trust and topical authority. Become the definition that answer engines quote.
- **Reader-value test:** could they explain the concept to a colleague after reading?
- **Formats:** definitive guides, explainers, how-tos, glossary pieces
- **Internal linking:** lateral to sibling TOFU spokes + one early link to the cluster hub; 1–2 *down-funnel* links max, framed as "next step" (e.g., to a MOFU comparison). Goal: keep the reader inside the cluster, feed hub authority.
- **External linking:** generous — **4–10** links to primary research, data, canonical definitions. Outbound generosity is an E-E-A-T and citability signal here, not a leak.
- **CTA depth:** soft only — newsletter, free tool, related guide. Never demo/pricing.
- **KPI:** rankings, snippet & AI-citation wins, pages-per-session.

## MOFU — Evaluate
*Queries: "best X", "X vs Y", "X alternatives", "X for <use case>", "how to choose X"*

- **Reader state:** solution-aware; comparing approaches or options.
- **Job:** give an honest evaluation framework. Help them build a defensible shortlist.
- **Reader-value test:** can they shortlist and justify it after reading?
- **Formats:** comparisons, criteria-driven listicles, buyer's guides, use-case pieces
- **Internal linking:** both directions, routed by readiness — *up-funnel* to TOFU explainers for readers missing concepts; *down-funnel* to BOFU proof (case studies, product how-tos, pricing) for ready readers. Goal: route each reader to their next step.
- **External linking:** moderate — **3–6** links: third-party benchmarks, reviews, pricing sources. Honest mention/links of alternatives builds the trust that makes the recommendation land.
- **CTA depth:** medium — free trial, comparison checklist, template.
- **KPI:** down-funnel click-through, assisted conversions.

## BOFU — Decide
*Queries: "X pricing", "X review", "how to do Y with X", implementation, templates*

- **Reader state:** deciding. Needs specifics and risk removal, not education.
- **Job:** remove the last objections with specifics — numbers, steps, screenshots, proof.
- **Reader-value test:** could they start doing it today after reading?
- **Formats:** product-led how-tos, case studies, implementation guides, calculators
- **Internal linking:** *down* to conversion pages (signup, pricing, demo) prominently; near-zero up-funnel links — don't send a ready buyer back to school. Goal: shortest path to action.
- **External linking:** minimal but high-trust — **1–3** links to independent proof only. Don't leak ready-to-act readers.
- **CTA depth:** direct — trial, demo, pricing. Early placement (first third) is fine.
- **KPI:** conversions from page.

## Cross-stage rules

1. One article = one funnel stage. A piece trying to serve all three serves none — split the keyword instead.
2. Funnel stage is recorded in `00-brief.md`, confirmed in `01-research.md`, and stamped into `article-final.md` front-matter.
3. Link counts/directions above are enforced by stage 06 and audited at stage 09.
