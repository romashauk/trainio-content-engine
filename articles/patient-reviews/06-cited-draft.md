# 06 — Citations & link audit: patient reviews

All external links fetched 2026-08-03. Cited body = article-final.md.

## Claims ledger

| Claim | Source | Verified |
|---|---|---|
| FTC rule bans compensation/incentives conditioned on review sentiment; addresses suppression; effective 2024-10-21 | eCFR, 16 CFR Part 465 (Trade Regulation Rule on the Use of Consumer Reviews and Testimonials) | ✓ (search-confirmed effective date + prohibitions; ecfr.gov loads) |
| 59% of patients called rating sites important when choosing a physician (2012 survey) | Cooper HJ, "Pearls: How to Address Negative Online Patient Reviews," *Clin Orthop Relat Res* 476(6):1162–1163 (2018), citing a 2012 JAMA survey — year disclosed in-text as 2012 | ✓ fetched |
| Manasa Health Center: $30,000 OCR settlement, June 2023; PHI (mental-health diagnosis/treatment) disclosed in replies to negative Google reviews; 4 patients; CAP + monitoring | HIPAA Journal report (fetched ✓). HHS.gov primary press release exists but hard-403s all non-browser fetchers — per link-verification rule the *verifiable* report is linked, with HHS OCR named inline as the actor | ✓ fetched |
| "Even confirming someone is a patient is a disclosure" | Direct consequence of the Privacy Rule as applied in the Manasa case framing; stated as reasoning, not a quoted stat | ✓ (reasoning, attributed context) |
| Dropped: "82% of patients use online reviews" (appears in Cooper) | Origin survey unnamed in the article → chase-the-chain fails | ✗ removed |
| Google-specific policy citation for review gating | support.google.com not fetch-verified → softened to "the FTC rule and the platforms' own policies," no link, no specific policy quoted | adjusted |

No [CLAIM-CHECK] tags remain.

## Link audit

| # | Anchor | Target | Type | Dir | Tier |
|---|---|---|---|---|---|
| 1 | Cooper (2018) in Clinical Orthopaedics and Related Research | pmc.ncbi.nlm.nih.gov/articles/PMC6263574/ | ext | — | T1 (DR95) |
| 2 | rule on consumer reviews and testimonials | ecfr.gov …/part-465 | ext | — | T1 (.gov) |
| 3 | $30,000 after it answered negative Google reviews… | hipaajournal.com/30000-penalty-… | ext | — | T2 (industry pub; primary bot-blocked, actor named inline) |
| 4 | patient experience | /blog/how-to-improve-patient-experience | int | up (hub) | — |
| 5 | the angry patient at the desk | /blog/how-to-deal-with-angry-patients | int | lateral | — |
| 6 | structured customer-service training | /blog/healthcare-customer-service-training | int | lateral | — |
| 7 | AI roleplay | /blog/ai-roleplay-training-healthcare | int | down (1) | — |
| 8 | copay and billing conversation | /library/payments-collections/ask-for-a-copay-without-the-awkwardness | house | — | exempt |
| 9 | owning and fixing the office's mistake | /library/empathy-patient-experience/own-and-fix-the-office-s-mistake | house | — | exempt |
| 10 | patient access scenarios | /solutions/patient-access | house | — | exempt |
| — | CTA band | /library | house | — | exempt |

**Counts:** external **3** (2–4 ✓) · editorial internal **4** (MOFU cap 5–7 ✓ — under; placement beats count) · house 4 · conversion links **0** ✓. All internal targets confirmed against live sitemap.
