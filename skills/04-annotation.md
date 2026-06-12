# SKILL 04: Annotation (product/CTA mapping)

**Input:** `03-outline.md`, `brand/products.md`
**Output:** `articles/<slug>/04-annotations.md`
**Standards:** `engine/funnel.md` (CTA depth ladder)

Purpose: a discrete, every-time pass that marks where products/CTAs belong, so drafting weaves them in naturally instead of bolting them on.

## CTA depth by funnel stage (hard rule)

| Stage | Allowed CTA types | Placement |
|-------|------------------|-----------|
| TOFU | soft: newsletter, free tool, related guide | last third only |
| MOFU | medium: free trial, checklist, template | after the evaluation framework is established |
| BOFU | direct: trial, demo, pricing | early placement OK (first third) |

Violating the ladder (e.g., a demo CTA in a TOFU explainer) destroys the trust the article exists to build. Don't.

## Process

1. Check `brand/products.md`.
   - **If absent (current state):** still produce the output — mark typed slots: `[CTA-SLOT: type=<soft|medium|direct> — <section> — a product solving <problem> fits here because <reason>]`. These become drop-in points when brand assets arrive.
2. If present: for each outline section, ask "can a product/feature be mentioned here in a way that is USEFUL to the reader?" Only annotate clear yeses.
3. For each annotation: section, product/feature, CTA type (must match the funnel ladder), the reader problem it solves at that moment, and a one-line framing (show-don't-tell: a use case, not a sales line).
4. Cap: ~1 mention per 400 words. More reads as an advertorial and will be cut in editing anyway.

## Quality bar

Every annotation passes two tests: "would the reader thank us for this mention?" and "is the CTA depth legal for this funnel stage?" Fail either → delete it.
