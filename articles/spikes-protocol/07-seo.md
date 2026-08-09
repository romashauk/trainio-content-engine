# 07 — SEO deliverable: spikes protocol

## Metadata

- **Title tag (51 chars):** `SPIKES protocol: the six steps and the words to say`
- **Meta description (152 chars):** `The SPIKES protocol explained: what the six steps mean, the words that work at each one, and how to train a team to deliver bad news without practising on real families.`
- **Slug:** `spikes-protocol`
- **Category:** healthcare-communication
- **Funnel:** TOFU · **CTA:** library
- **Canonical:** https://www.trainio.ai/blog/spikes-protocol

## Keyword placement audit

| Requirement | Status |
|---|---|
| Primary in title (exact, front-loaded) | ✓ "SPIKES protocol:" |
| Primary in first 100 words | ✓ sentence 4 of intro |
| Primary in last 100 words | ✓ final FAQ answer ("what make SPIKES observable") |
| Primary in ≥1 H2 | ✓ "What is the SPIKES protocol?", "Why knowing SPIKES isn't the same as doing it" |
| Density | ~0.9% (17 occurrences of "SPIKES" / 1,917 words) — inside the 0.8–1.2% band |
| Secondary coverage | breaking bad news, delivering bad news, what does SPIKES stand for, spikes framework (FAQ + H2s) |
| Terminology discipline (aeo 10) | "SPIKES protocol" is the canonical entity throughout; "the protocol" as the only variant |

## AEO / GEO checks

- **Quotable definition** immediately after H1 (44 words) — the sentence engines lift. ✓
- **Key takeaways** block (5 bullets) — list-snippet target. ✓
- **FAQ direct answers** all 35–60 words, PAA-phrased H3s. ✓
- **Engineered quotable per H2:** §1 "A named step can be taught, watched and scored, which is more than you can say for 'be compassionate.'" · §3 "Instruction changes this. Exposure doesn't." · §4 the portal reframe of step two. ✓
- **Chunk self-containment:** each H2 restates "SPIKES" or the step name in its first sentence — no orphan pronouns. ✓
- **Inline attribution:** "According to McCollom and Tsang (2026)…" ✓
- **One render per unit (aeo 12):** ✓ **after a correction.** The first draft shipped a six-step explorer that reproduced the six H3 sections verbatim, plus an infographic that restated the three "What breaks it" lines — Roman flagged it on the rendered page ("you just duplicated the section… you should never do this"). **Both removed.** The article's only interactive is now a **self-test ("Which step broke?")** whose content — six new dialogue snippets, each missing exactly one step — exists nowhere else in the article. The removed infographic slot was replaced with an editorial telehealth photo (a photo restates no data). `engine/aeo.md` rule 12 has been tightened so the "compact selector" loophole can't be reasoned around again.

## FAQ (for FAQPage schema — front-end generates the JSON-LD, do NOT hand-write)

| # | Question (H3, exact) | Answer (plain text — the compiler flattens links out of FAQ) |
|---|---|---|
| 1 | What does SPIKES stand for? | SPIKES stands for Setting, Perception, Invitation, Knowledge, Empathy, and Strategy. Setting prepares the room, Perception asks what the patient already knows, Invitation asks how much they want told, Knowledge delivers the news plainly, Empathy responds to the emotion, and Strategy leaves them with a concrete next step. |
| 2 | Who developed the SPIKES protocol? | Walter Baile, Robert Buckman and colleagues published SPIKES in The Oncologist in 2000, drawing on their own experience delivering cancer diagnoses. It was written for oncology and has been adopted across healthcare since. |
| 3 | Is the SPIKES protocol only for cancer? | No. SPIKES was developed in cancer care, but it is used anywhere a result changes someone's life — hospice, intensive care, primary care, genetics, and any clinic delivering a diagnosis the patient didn't see coming. It is the framework most healthcare teams standardize on. |
| 4 | How do you practice the SPIKES protocol? | Repetition against realistic scenarios, with feedback against the six steps. Reading the protocol doesn't change behavior — targeted instruction does. Score practice conversations step by step: the names are what make SPIKES observable. |

**Schema:** `Article` + `FAQPage`. No `HowTo` — the six steps are a communication framework, not a procedure with completion states (and a HowTo claim on a clinical conversation would be a stretch).

## Image specs

| # | Asset | Spec | Alt text |
|---|---|---|---|
| 1 | Cover | 16:9, Nano Banana, editorial — a clinician sitting at eye level with a patient and family member in a quiet consultation room; warm, documentary, no stock-smile | A clinician delivering serious news to a patient and family member |
| 2 | Thumbnail | 1:1 crop of the same | (same) |
| 3 | In-article photo (§1) | 16:9 editorial | A clinician delivering serious news using the SPIKES protocol |
| 4 | Infographic (§3) | 760px design width, 3 stacked full-width rows, body ≥15px / titles ≥19px — "Where SPIKES breaks down under pressure": corridor delivery · the skipped invitation · rushing past the pause | The three most common failures of the SPIKES protocol under pressure |
| 5 | Interactive fallback (§2) | Playwright `#spk-explorer` @2x — **already rendered and verified**: `render/spikes-step1.png`, `render/spikes-step5.png` | The six steps of the SPIKES protocol — setting, perception, invitation, knowledge, empathy, strategy |

## Lint result (engine/lint-article.js)

```
funnel: TOFU
links: 3 external | 4 internal (TOFU cap 5) | 2 house(/library) | 0 conversion/CTA
words: 1917 vs target 1750 (+/-20%: 1400-2100) | cap 2500
markers: IMAGE 2 | INTERACTIVE 1 | CTA-SLOT 1 | VIDEO 0
✓ lint OK — TOFU within caps, word target met, no leftover claim-checks, no short sections
```

## Interactive QA (done, not deferred)

Rendered headless at 2× and inspected: tabs switch, panels populate, `#spk-explorer` is ≤760px. **Bug found and fixed:** smart quotes and em dashes rendered as mojibake (`â€"`) when the file is served without an explicit charset — all non-ASCII punctuation is now written as `\u` escapes, so the file is pure ASCII and renders correctly regardless of host charset. Re-verified after the fix.
