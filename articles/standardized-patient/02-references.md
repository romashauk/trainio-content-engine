# 02 — References & link map: standardized patient

## Cluster position

**Cluster:** Clinical simulation & practice (NEW — this article opens it).
**Role:** HUB. Planned spokes (not yet built): patient-simulation types, nursing simulation scenarios / SP script examples, simulation debriefing, clinical skill decay. Plan: `content-plan/demo-mined-ideas-2026-07-14.md`.

## External sources — verified 2026-07-14 (TOFU cap: 2–4, DR-50+ / T1 only)

| # | Source | What it proves | Verified fact (verbatim) | Tier |
|---|---|---|---|---|
| 1 | ASPE Standards of Best Practice — Lewis, Bohnert, Gammon, Hölzer, Lyman, Smith, Thompson, Wallace, Gliva-McConvey. *Advances in Simulation* 2:10 (2017). `https://link.springer.com/article/10.1186/s41077-017-0043-4` | What running an SP program actually involves — the field's own standards body | Five domains: "safe work environment; case development; SP training for role portrayal, feedback, and completion of assessment instruments; program management; and professional development" (extracted from the ASPE SOBP PDF, 2026-07-14) | T1 (peer-reviewed, standards body) |
| 2 | Columbia University Vagelos College of Physicians and Surgeons — Standardized Patients (SP) | Published SP pay rate + session minimum | "SP rate is currently $30 per hour, with a 4-hour minimum for sessions" | T1 (.edu, DR 90) |
| 3 | University of Vermont Larner College of Medicine — Standardized Patient Program | Published SP pay rate; SPs are paid for training too | "paid for training and simulation events at a base rate of $25.00 per hour for most sessions" | T1 (.edu) |
| 4 | Penn Medicine (Perelman) SP Program — SP applicant info | Pay rate + the training-hours reality + minimum-pay rule | "SPs are paid $23 per hour for both training and performances"; "SPs always receive a minimum of two hours' pay"; "Some programs have three to six hours of training, and one or two eight-hour performances" | T1 (.edu, DR 91) |

At the 4-link cap — no more external links. (Wikipedia's "Simulated patient" was read for history/limitations but is NOT linked: chase-the-chain rule; Howard Barrows/1963 origin will be stated as background, not as a cited stat. `healthysimulation.com` returned 403 — not used.)

**Cost-math inputs (all sourced above — no invented numbers):** actor rate $23–30/hr (median ~$25); SPs are paid for *training* as well as delivery; case training runs 3–6 hours; sessions carry 2-hour (Penn) to 4-hour (Columbia) minimums. Plus the unpriced part the standards make explicit: case development, SP training, program management — the ASPE domains.

## Internal links (TOFU: editorial cap 4–5; `/library` + `/library/*` are HOUSE links, exempt per engine rule 2026-07-10)

### Editorial (4 — at cap)

| Target | Direction | Anchor (proposed) | Home section | Why the reader needs it there |
|---|---|---|---|---|
| `/blog/role-play-scenarios-healthcare` | lateral (MOFU) | "10 conversations worth rehearsing" | Alternatives H2 | They've decided to practice — this is the "what do we practice" answer |
| `/blog/nursing-competency-assessment` | lateral (MOFU) | "how simulation fits alongside other competency-assessment methods" | Scoring H2 | SP encounters produce competency evidence; this is the method-selection context |
| `/blog/ai-roleplay-training-healthcare` | down-funnel (1 of max 2 allowed) | "how AI voice roleplay actually works — including its limits" | Alternatives H2 | The honest mechanics of the alternative we sell; keeps the claim out of this page |
| `/blog/de-escalation-training-healthcare-workers` | lateral (MOFU pillar) | "choosing a de-escalation training approach" | Limits H2 or FAQ | The reader whose real job is de-escalation skills, not SP methodology |

### House / funnel (exempt from cap — use sparingly, at point of need)

- `/library/difficult-conversations/deliver-a-serious-diagnosis-spikes` — encounter-anatomy H2 (the SPIKES protocol encounter is the canonical SP case)
- `/library/enrollment-acceptance/run-a-post-diagnostic-consult-end-to-end` — scoring H2 (structured consult scored against a rubric = the VoC use case)
- `/library/patient-education/explain-vo2-max-results-to-a-worried-member` — alternatives H2 (a real scenario a cash-pay clinic would otherwise hire an SP for)
- `/library/difficult-conversations/talk-a-family-through-goals-of-care` — alternatives H2
- CTA band → `/library` (soft, TOFU-legal). **No /demo, /pricing, /free-trial anywhere on this page.**

## Reciprocal links (orphan prevention — stage 09 TODO)

| Existing article | Suggested anchor → new hub |
|---|---|
| `nursing-competency-assessment` | in the simulation/observation method row: "what a standardized patient program involves" |
| `role-play-scenarios-healthcare` | intro or method context: "the standardized-patient tradition these scenarios come from" |
| `ai-roleplay-training-healthcare` | "how this compares with standardized patients" |
| `best-ai-roleplay-training-healthcare` | same |

## Down-funnel destination (the ONE next step)

`/library` — see and try real scenarios. TOFU-legal, matches Roman's "value first, not salesy" directive: the reader leaves with something to use, not a sales page.

## Modules to reuse

- `nursing-competency-assessment` — method-picker interactive pattern (build a *different* interactive here: a cost/practice-density calculator, not another picker).
- `nurse-retention-strategies` — working calculator pattern (retention-rate calc) → reuse its JS/CSS shell for the SP cost calculator.
- `brand/products.md` — approved product facts only if/when Trainio is named: 1,000+ scenarios, rubric-based feedback, instant. NOT pricing (TOFU).
