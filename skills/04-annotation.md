# SKILL 04: Annotation (product / CTA / quote mapping)

**Input:** `03-outline.md`, `01-research.md` (confirmed funnel stage + quotes), `01b-voc.md` (if present), `brand/products.md`, `brand/site.md`
**Output:** `articles/<slug>/04-annotations.md`
**Standards:** `engine/funnel.md` (mention caps, CTA depth ladder, quote minimums), `brand/products.md` (approved language, CTAs, ICPs). Canonical: `brand/guidelines/product_positioning.md` — if it conflicts with anything below, the guideline wins.

Purpose: a discrete, every-time pass that maps where Trainio mentions, CTAs, and expert quotes belong — so stage 05 weaves them in naturally instead of bolting them on. This pass enforces the per-stage caps **before** a single sentence is drafted.

## Stage caps (hard rule — from `engine/funnel.md`)

The article's funnel stage was confirmed by the SERP in `01-research.md`. Read it first, then apply the matching row. Never exceed the mention cap; never undershoot the quote minimum.

| Stage | Trainio mentions | Expert quotes (min) | CTA depth | Internal-link targets |
|-------|------------------|---------------------|-----------|----------------------|
| **TOFU** | **0–1** — only as a natural, non-promotional example | **≥1** (full attribution) | **soft** — link to a MOFU guide or the scenario library; **never** /demo, /pricing, /free-trial (body links included) | Cluster siblings + the hub (primary), MOFU articles (secondary) |
| **MOFU** | **1–2** — illustrative ("tools like Trainio approach this by…") | **≥2 — at least 1 practitioner/VoC voice + 1 external industry voice** | **medium** — the matching `/solutions/<setting>` LP, the library, or a gated resource; after the evaluation framework is established | Solutions LPs + `/library` + cluster articles, plus 1 forward link to a BOFU page |
| **BOFU** | **present throughout, but helpful first** — lead with the reader's answer, never the pitch; no unsubstantiated superlatives | **≥1 social-proof element** | **direct** — the matching `/solutions/<setting>` LP or free trial; single clear CTA at the end; early placement (first third) is fine | Solutions LPs + `/library` + MOFU for depth |

Violating the ladder (a demo CTA dropped into a TOFU explainer, a third Trainio mention in a MOFU guide) destroys the trust the article exists to build. Don't.

## The CTA destination rule (Roman, 2026-06-30 — overrides the engine default)

**Route conversion CTAs to the relevant `/solutions/<setting>` landing page, NOT `/demo` or `/free-trial`.** The solutions LPs are the buyer hubs — they route on to demo and trial themselves — so sending blog readers to the LP keeps them in the funnel context for their care setting instead of dropping them on a generic form.

Pick the LP by care-setting relevance (full list in `brand/site.md`):

| Article context | CTA destination |
|---|---|
| behavioral health, crisis de-escalation, CARF/Joint Commission competency | `/solutions/behavioral-health` |
| senior living, memory care, dementia communication, caregiver turnover | `/solutions/senior-living` |
| front desk, patient access, complaints, collections | `/solutions/patient-access` |
| home care / home health, caregiver retention, client churn | `/solutions/home-care` |
| hospice, end-of-life conversations, CAHPS Hospice | `/solutions/hospice` |
| dental front office, case acceptance, treatment-cost talks | `/solutions/dental-front-office` |
| pharmacy, counter conflict, refill/insurance conversations | `/solutions/pharmacy` |
| genuinely setting-agnostic | `/library` (proof) — trial only if the article is BOFU self-serve |

Use `/library?audience=…` deep links for "see example scenarios" contexts; use the solutions LP whenever the article discusses a setting at buying-relevant depth.

## Process

1. **Read `01-research.md`** for the confirmed funnel stage, the primary/secondary keywords, and the quotes already gathered. Read `brand/products.md` for approved features, the ICP table, plan limits, and the real CTAs.
   **1b. Feature-selection pass (MOFU/BOFU articles with a Trainio section):** pick the **4–5 features this article's reader actually evaluates on**, per the ICP table in `brand/products.md`. Record the shortlist with a one-line, benefit-first description each (≤~25 words, no plumbing) — stage 05 writes from this shortlist, not from the full catalog. A feature the reader doesn't care about (SSO in a caregiver-onboarding article) is noise even when it's impressive.
2. **Map expert quotes first.** For each quote in `01-research.md` / `01b-voc.md`, mark the section where it lands and the point it advances — place after the argument is set up, never at the section start, and follow it with 1–2 sentences tying it back. If the stage minimum isn't met, flag the gap: `[QUOTE-GAP: <stage> needs <what> — source via stage 01]`. Never invent a quote, name, title, or result.
3. **Map Trainio mentions.** Walk each outline section and ask: *"Can Trainio be mentioned here in a way that is genuinely USEFUL to the reader?"* Only annotate clear yeses, and only up to the stage cap. Each mention must:
   - Lead with the reader's **outcome** (fewer complaints, fewer incidents, new hires ready sooner, a competency record that survives a survey), explained by the **mechanism** (voice roleplay with an AI persona, rubric feedback, assignments by role/unit) — never the reverse.
   - Match an ICP row from `products.md`, not a generic claim.
   - **Never position Trainio as an LMS**, a training platform, or a system of record. It's the practice layer in front of whatever they already run. Frame contrasts as "compliance modules", "completion tracking", "your existing training system".
   - In BOFU, pair any material claim with an internal link to the matching solutions LP or `/library`, and acknowledge the honest limitation where the section invites it (practice doesn't replace clinical training or competency sign-off; HIPAA BAAs, SSO and HRIS are **Enterprise-only**).
4. **Map CTAs.** Place CTA slots at the stage-legal depth and position, using a **real** destination from the table above — never invent a URL:
   `[CTA-SLOT: type=<soft|medium|direct> — <section> — label "<exact CTA text>" → <path>]`
5. **Density cap.** Roughly **1 Trainio mention per 400 words**, never above the stage cap. More reads as advertorial and gets cut in editing anyway.

## Annotation format (one block per item)

```
[ANNOTATION]
section: <H2/H3 from the outline>
type: product-mention | cta | quote
stage-legal: yes (cap <n>, this is mention <k>/<n>)
reader problem at this moment: <what the reader is trying to do here>
framing (show-don't-tell): <one-line use case, not a sales line — outcome then mechanism>
source: <products.md feature/ICP row | 01-research.md quote w/ name,title,org,year | 01b-voc.md VoC phrasing>
internal link (if claim): [INTERNAL-LINK: <anchor> → <slug-or-path>]
```

CTA blocks use `[CTA-SLOT: …]` as in step 4. Quote blocks name the speaker, title, org, and year, and whether they're practitioner or external.

## Quality bar

Every annotation passes four tests, and fails any one → delete it:

1. **"Would the reader thank us for this mention?"** — if it's there to sell rather than help, cut it.
2. **"Is the CTA depth legal for this funnel stage, and does it point at the right solutions LP?"**
3. **"Is the source real and approved?"** — quotes attributed and from 01/01b; claims survive a skeptical click. No inventions.
4. **"Does this stay out of the LMS lane?"** — no LMS positioning, comparison, or vocabulary.

Close the file by confirming the stage's mention cap and quote minimum are both satisfied (or that gaps are flagged for stage 01 to fill).
