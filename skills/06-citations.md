# SKILL 06: Citations, claims & links

**Input:** `05b-humanized.md`, `02-references.md`
**Output:** `articles/<slug>/06-cited-draft.md`
**Standards:** `engine/linking.md`, `engine/funnel.md`

## Part A — Claims

1. **Extract claims.** List every verifiable claim: statistics, dates, "studies show", tool capabilities, pricing, anything a skeptical editor would circle. Include all `[CLAIM-CHECK]` tags.
2. **Verify each** via web search. **Chase the chain to the primary source** — link the origin of a stat, never a blog quoting it (T1 > T2 per `engine/linking.md`; T3 never). Check dates: a stale stat presented as current is a failed verification.
3. **Resolve:** verified → inline link at the claim, formatted with attribution ("According to <source> (<year>)…"); outdated → replace with current figure + source; unverifiable → rewrite without the claim or cut it. Flagged-and-kept is not an option.

## Part B — Links

1. **Internal:** resolve every `[LINK: …]` marker from the draft using the 02 link plan. Apply anchor rules (descriptive, varied, partial-match; never "click here") and placement rules (point of need, first internal link in first 25%, one mention per target) from `engine/linking.md`. If targets are placeholders (no brand assets yet), keep `[INTERNAL-LINK: topic — direction]` markers — max 5.
2. **External:** fetch every external link; confirm it loads AND says what we claim. Replace or cut failures.
3. **Funnel compliance (governing spec — `brand/guidelines/linking_strategy_guidelines.md`):** **2–4 external links, all stages**, DR-50+ only; internal caps TOFU 4–5 / MOFU 5–7 / BOFU 4–6; **TOFU never links /demo, /pricing, signup, or trial pages** (body links included, not just CTAs); no competitor/SaaS links except the BOFU competitor-homepage exception. Count and fix — over/under → add or cut, don't rationalize.

## Part C — Audit trail

Append two tables to the output:

1. **Claims ledger:** claim → verdict → source URL (the audit trail for future content updates).
2. **Link audit:** anchor → target → internal/external → funnel direction → source tier. Stage 08 renders this in the preview; stage 09 blocks publish on violations.

## Quality bar

Zero unsourced statistics in the body. Every link fetched and verified — snippets lie.
