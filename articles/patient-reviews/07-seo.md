# 07 — SEO deliverable: patient reviews

## Metadata
- **Title (56):** How to Ask Patients for Reviews (and Answer the Bad Ones)
- **Meta (139):** Scripts to ask patients for reviews, HIPAA-safe replies to the bad ones, the 2024 FTC rules, and the conversations that write bad reviews.
- **Slug:** patient-reviews · **Category:** healthcare-communication · **Funnel:** MOFU · **CTA:** library
- **Canonical:** https://www.trainio.ai/blog/patient-reviews

## Keyword audit
Primary "how to ask patients for reviews": title ✓ (exact) · first 100 words ✓ · H2 ✓ ("How to ask patients for reviews") · last 100 words ✓ (FAQ). Secondaries: respond-to-negative family (H2 + FAQ), review gating, google reviews for doctors (FAQ phrasing "Can doctors respond to Google reviews"). Canonical entity: "patient reviews"; no synonym drift ("ratings" avoided except where sourced).

## AEO checks
- Direct-answer blocks under both question H2s (Ask 44w · Respond 46w) ✓
- Engineered quotables: §Rules "'Leave us a five-star review for a gift card' is now a federal violation, not a growth hack" · §Respond "replying 'we're sorry your appointment ran late' confirms the reviewer was your patient — that confirmation is itself the disclosure" · §Upstream "Most one-star reviews are transcripts of a single failed conversation" ✓
- Inline attribution: Cooper (2018) CORR + 2012 JAMA survey; FTC rule with effective date; OCR/Manasa with amount+date ✓
- Rule 12: widget carries 4 situation templates that exist nowhere in prose; prose carries the 2 general templates — no duplicated unit ✓
- Chunk self-containment: each H2 opens restating "reviews/patients," no orphan pronouns ✓

## FAQ (5, for FAQPage schema — compiler flattens links; answers are plain text) — as in article-final.

## Images
1. Cover 16:9 + thumb 1:1 — front-desk checkout moment, editorial, no stock-smile (Nano Banana at compile).
2. Inline photo §Ask — coordinator + patient at checkout (generated at compile).
3. Widget fallback — `render/review-response-builder-fallback.html` → PNG at compile (`#card` @2x).

## Lint (final)
Re-run after meta trim — expect: 3 ext / 5 int (MOFU ≤7) / house exempt / 0 conversion / ~1,700w in window 1,440–2,160 / meta ≤155 ✓.

## Widget QA (done)
Rendered headless @2x: tabs switch, all four panels populate with correct typographic punctuation (\u-escaped source, pure ASCII file), copy button works ("Copied" state verified). Screenshots: `render/qa-tab1.png`, `render/qa-tab3-copied.png`.
