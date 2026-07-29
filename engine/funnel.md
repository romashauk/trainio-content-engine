# Funnel Standards (TOFU / MOFU / BOFU)

Every article gets a funnel stage: hypothesized at intake (00), **confirmed by the SERP at research (01)** — what Google ranks reveals what readers at this query actually want. The stage changes the article's goal, format, linking, and CTAs. When in doubt, the SERP decides.

## TOFU — Learn
*Queries: "what is X", "how does X work", "X guide", concepts, definitions*

- **Reader state:** problem-aware, not solution-aware. May not know the product category exists.
- **Job of the article:** teach one thing completely. Build trust and topical authority. Become the definition that answer engines quote.
- **Reader-value test:** could they explain the concept to a colleague after reading?
- **Formats:** definitive guides, explainers, how-tos, glossary pieces
- **Internal linking:** lateral to sibling TOFU spokes + one early link to the cluster hub; 1–2 *down-funnel* links max, framed as "next step" (e.g., to a MOFU comparison). **Cap 4–5 internal total.** **Never link /demo, /pricing, signup, or trial pages — anywhere, including body links** (not just the CTA). Goal: keep the reader inside the cluster, feed hub authority.
- **External linking:** **2–4** links to DR-50+ primary research, data, and canonical definitions (governing spec: `brand/guidelines/linking_strategy_guidelines.md`). High-authority outbound is an E-E-A-T/citability signal — but stay within 2–4.
- **CTA depth:** soft only — newsletter, free tool, related guide. Never demo/pricing.
- **KPI:** rankings, snippet & AI-citation wins, pages-per-session.

## MOFU — Evaluate
*Queries: "best X", "X vs Y", "X alternatives", "X for <use case>", "how to choose X"*

- **Reader state:** solution-aware; comparing approaches or options.
- **Job:** give an honest evaluation framework. Help them build a defensible shortlist.
- **Reader-value test:** can they shortlist and justify it after reading?
- **Formats:** comparisons, criteria-driven listicles, buyer's guides, use-case pieces
- **Internal linking:** both directions, routed by readiness — *up-funnel* to TOFU explainers for readers missing concepts; *down-funnel* to BOFU proof (case studies, product how-tos, pricing) for ready readers. **Cap 5–7 internal total.** Goal: route each reader to their next step.
- **External linking:** **2–4** links to DR-50+ sources: third-party benchmarks, reviews, standards bodies. Never link competitor/SaaS blogs. (Governing spec: `brand/guidelines/linking_strategy_guidelines.md`.)
- **CTA depth:** medium — the matching `/solutions/<setting>` LP (see the CTA destination rule below), the scenario library, or a gated resource.
- **KPI:** down-funnel click-through, assisted conversions.

## BOFU — Decide
*Queries: "X pricing", "X review", "how to do Y with X", implementation, templates*

- **Reader state:** deciding. Needs specifics and risk removal, not education.
- **Job:** remove the last objections with specifics — numbers, steps, screenshots, proof.
- **Reader-value test:** could they start doing it today after reading?
- **Formats:** product-led how-tos, case studies, implementation guides, calculators
- **Internal linking:** *down* to conversion pages (signup, pricing, demo) prominently; near-zero up-funnel links — don't send a ready buyer back to school. **Cap 4–6 internal total.** Goal: shortest path to action.
- **External linking:** **2–4** links to independent, DR-50+ proof. BOFU may link a competitor's official homepage/pricing (one per competitor, `rel=nofollow`) per the guideline's BOFU exception — never a competitor blog. Don't leak ready-to-act readers.
- **CTA depth:** direct — the matching `/solutions/<setting>` LP (see below), or the free trial for self-serve intent. Early placement (first third) is fine.
- **KPI:** conversions from page.

## The CTA destination rule (Roman, 2026-06-30 — overrides the defaults above)

**Conversion CTAs point at the relevant `/solutions/<setting>` landing page, not `/demo` or `/free-trial`.** The solutions LPs are the buyer hubs and route on to demo/trial themselves; sending blog readers there keeps them in the funnel context for their care setting instead of dropping them on a generic form.

Pick by care-setting relevance — behavioral health · senior living · patient access · home care · hospice · dental front office · pharmacy (full table in `skills/04-annotation.md`, URLs in `brand/site.md`). Genuinely setting-agnostic articles route to `/library`. This is set at stage 02 (conversion destination), allocated at stage 04 (CTA slots), and written at stage 05.

## Mention caps & quote minimums (enforced at stage 04)

| Stage | Trainio mentions | Expert quotes (min) |
|---|---|---|
| TOFU | 0–1, natural example only | ≥1, full attribution |
| MOFU | 1–2, illustrative | ≥2 — ≥1 practitioner/VoC + ≥1 external industry voice |
| BOFU | present but helpful-first | ≥1 social-proof element |

Roughly 1 mention per 400 words, never above the cap.

## Cross-stage rules

1. One article = one funnel stage. A piece trying to serve all three serves none — split the keyword instead.
2. Funnel stage is recorded in `00-brief.md`, confirmed in `01-research.md`, and stamped into `article-final.md` front-matter.
3. Link counts/directions follow the governing spec `brand/guidelines/linking_strategy_guidelines.md` (2–4 external DR-50+ all stages; internal caps above; TOFU never links /demo or /pricing). Enforced at stage 06, **auto-checked at compile (08 — `compile-article.js` prints a `links:`/`COMPLIANCE` line)**, and audited at stage 09.
4. **Lane rule:** Trainio is a practice layer, never an LMS. No LMS positioning, LMS comparisons, or LMS-buyer keywords at any stage — that's EducateMe's lane.
