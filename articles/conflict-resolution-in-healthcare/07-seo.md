# 07 — SEO/AEO package: conflict-resolution-in-healthcare

## Metadata
Title tag: Conflict Resolution in Healthcare: Styles, Steps & Scripts   (58 chars)
Meta description: Conflict on care teams hurts patients and retention. Learn the types, the five conflict-resolution styles, a six-step process, and scripts that work.   (150 chars)
Slug: conflict-resolution-in-healthcare
Funnel stage / category: TOFU (+ MOFU bridge) · /blog/category/healthcare-communication

## FAQ answers for schema (→ post.faqs; front-end auto-builds FAQPage JSON-LD)
1. What is conflict resolution in healthcare?
2. What are the most common types of conflict in healthcare?
3. What are the five conflict resolution styles?
4. What are the steps to resolve a conflict on a healthcare team?
5. Why is conflict resolution important in healthcare?
6. How do nurses handle conflict?
(Full 40–60-word answers live in article-final.md `## FAQ` → compiled to `faqs[]`.)

## HowTo (→ post.howto; front-end auto-builds HowTo JSON-LD)
Name: How to resolve a conflict on a healthcare team
Steps (6): Make it safe and pick the moment · Name the real issue, not the person · Listen to understand · Anchor on the shared goal · Build the solution together · Close the loop
(Compiler only auto-detects "Week N" H3s, so `howto` is added to 08-sanity.json at compile post-edit.)

## Image specs (generate + upload at asset step)
- **cover** 1600×800 — generative on-brand cover (cover-generator, seeded by slug); brand green, abstract "two-sides-meeting" motif. alt: "Conflict resolution in healthcare"
- **thumbnail** 500×500 — square variant of the cover.
- **[IMAGE 1] inline infographic** — "Types and sources of conflict in healthcare" (HTML→PNG, brand green): left column = 3 types, right column = 5 sources. alt: "types and sources of conflict in healthcare". Placement: end of "What are the common types and sources" section (afterKey set post-compile).
- **[INTERACTIVE] fallback image** — static poster of the five-styles explorer (the 5 styles + when-to-use), so the htmlEmbed stays crawlable/citable. alt: "the five conflict resolution styles and when to use each". File: inline-2-styles.png.

## Interactive
- `[INTERACTIVE: file=conflict-styles-explorer.html fallback=inline-2-styles.png ...]` — self-contained, CSS-scoped to a unique container, IIFE-wrapped JS (safe under htmlEmbed inline injection). Presents the 5 conflict-resolution styles as clickable cards (what it is / when to use in healthcare / the risk / example). Same content mirrored in the static table above it for AEO.

## AEO/GEO notes
- Definition snippet: "Conflict resolution in healthcare is …" — exact, quotable, first line of the definition section + echoed in FAQ #1.
- 5 styles as a comparison TABLE (the format engines extract for "styles/types") + interactive enhancement.
- 6 steps as numbered H3s → HowTo. Types/sources as a clean taxonomy.
- GEO: inline-attributed to the exact source pattern the live AI Overview cites (StatPearls + ANA + a clinical practical guide) + a recent T1 stat (Journal of Patient Safety 2022) and a 2024 review — fresher + more specific than incumbents.

## Changes applied vs cited draft
- Title 58 chars ✓ / meta 150 ✓; H1 (on-page) longer than title tag ✓.
- Primary keyword in title, H1, first sentence, and first 100 words ✓.
- **Collapsed duplicate internal links** (linking.md "one mention per target"): de-escalation-techniques → single link (kept in the 5-styles section; step 1 mention unlinked); therapeutic-communication → single link (kept in step 3; nursing-section mention unlinked).
- Key-takeaways reformatted to the compiler's `**Key takeaways**` + `-` bullets (not blockquote).
- FAQ heading set to literal `## FAQ` so the compiler extracts `faqs[]`.
- Mid-article soft CTA rendered as a natural inline `/library` link; end CTA handled by post-level `cta` band = **trial** (overrides the compiler's TOFU→library default — justified by the MOFU bridge + Roman's buyer-intent steer + publish directive).
- Schema: Article + FAQPage (from `faqs`) + HowTo (from `howto`). No hand-written JSON-LD.

## Honest weak points (engine self-critique)
1. Low search volume (exact term 150; realistic cluster ~400–500/mo). Value is AI-Overview citation + cluster authority + buyer relevance, not traffic volume.
2. Organic top-3 unrealistic at DR 1.4 (StatPearls/AHRQ/ANA wall); realistic win = page-1 long-tail + the KD-1 nursing terms + GEO citation.
3. The interactive widget renders via `htmlEmbed` inline mode — depends on the front-end embed block being deployed (HANDOFF flagged a pending redeploy of the inline/iframe generalization); fallback image keeps the section indexable regardless. Verify render at stage 09.
