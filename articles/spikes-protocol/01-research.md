# 01 — Research: spikes protocol

Data: Ahrefs MCP (keywords-explorer-overview + serp-overview, US, 2026-07-14); page fetches 2026-07-14.

## Verdict

- **Confirmed funnel stage:** TOFU. SERP = the original journal paper, PubMed abstract, university teaching PDFs, Wikipedia. Pure "explain this protocol" intent. Zero commercial results.
- **Primary keyword:** `spikes protocol` — 1,000/mo, **KD 7**, TP 900, parent = itself. AI Overview + PAA + video features.
- **Supporting cluster keywords (same page):** `spikes framework` (100/KD3, same parent, TP 900), `spikes protocol breaking bad news` (70), `breaking bad news` (450/KD8, AI Overview, parent = itself), `delivering bad news to patients` (20/KD0), `how to break bad news to a patient` (10/KD3, TP 150), `communicating bad news` (20). **Combined addressable ≈ 1,650/mo around one article.**
- **Winnability: GREEN — the strongest weak-SERP we've seen.** Yes, the DR spread is 51–97, but **not one page-1 result is a modern web article**: #2 is a PubMed *abstract* (DR95, 886 traffic), #4 and #5 are university teaching **PDFs** (UBC DR61, MD Anderson DR83), #7 is the 2000 journal paper behind a publisher wall, #8 another PDF, #9 a brand-new journal retrospective with 0 traffic, #6 Wikipedia. There is no practitioner-friendly, well-structured, script-carrying article on this SERP. At DR 1.4 we cannot out-authority PubMed — but we can be the page a human (and an answer engine) actually wants to read.
- **Snippet play:** no classic featured snippet held; PAA present. Target: the "what does SPIKES stand for" list + a 40–60w definition block.
- **GEO play: CHASE (top priority).** AI Overview with sitelinks to PubMed, Oxford Academic, ScienceDirect, Wikipedia, ONS, and two PDFs (Comagine, MD Anderson). The cited set is **all primary literature and static PDFs** — there is no citable *practitioner* source in it. A modern, precisely-structured, well-attributed article fills a real hole in what the AI Overview has to choose from.

## The page-1 gap (the angle)

Every ranking page explains what the six letters stand for — **none gives the actual words to say, and none addresses the documented execution gap: clinicians who know SPIKES still can't deliver it under pressure.** (Wikipedia's own criticism section names it: clinicians "struggle with consistent application due to time constraints and limited training.")

## Top-3 information-gain opportunities

1. **A fresher primary-source read than the entire SERP.** McCollom & Tsang, *"Reflecting on 25 years of SPIKES: bad news communication in our modern era,"* The Oncologist 31(4), oyag064 (2026) — verified fetch 2026-07-14. It updates SPIKES for telehealth ("lose the nonverbal cues to emotional expression") and for patients who read results in the **portal before the clinician calls**. Page 1's PDFs are 2000-era and say nothing about either. This is the freshness edge.
2. **The words to say.** Scripts per step — the format that already works for us (`how-to-deal-with-angry-patients` is scripts-first and live). No SERP result has a single line of dialogue.
3. **The execution gap, named and answered.** The retrospective reports that "clinicians trained with SPIKES demonstrated measurable improvements following targeted instruction" (citing an RCT on residents after video instruction). Knowledge → behavior needs reps. That is the article's spine, and it's honestly sourced rather than asserted.

## Fan-out matrix (sub-question → source → planned home)

| # | Sub-question | Source | Planned home |
|---|---|---|---|
| 1 | What is the SPIKES protocol? | AI Overview, keyword | Definition block after H1 (40–60w) |
| 2 | What does SPIKES stand for (six steps)? | PAA, keyword | §2 — six H3s + interactive |
| 3 | What do you actually SAY at each step? | Gap (no source has it) | §2 — script lines per H3 |
| 4 | Who created SPIKES / where does it come from? | Wikipedia, Baile 2000 | §1, one sentence + FAQ |
| 5 | Is SPIKES only for cancer? | PAA-adjacent, ONS result | FAQ |
| 6 | Why do clinicians struggle to use it? | Wikipedia criticism + 2026 retrospective | §3 — the execution gap |
| 7 | Does SPIKES training actually work? | 2026 retrospective (RCT reference) | §3 |
| 8 | How does SPIKES work over telehealth / when the patient already saw the portal? | 2026 retrospective | §4 (nobody on page 1 has this) |
| 9 | What are the criticisms/limits of SPIKES? | Wikipedia | §3 close (rigidity; clinician-centric) |
| 10 | How do you practise/train a team on it? | Buyer need + VoC | §5 |
| 11 | What are the alternatives to SPIKES (BREAKS, ABCDE)? | Field knowledge | §1 — compact table |
| 12 | How do you break bad news to a family (not the patient)? | Library scenarios, `breaking bad news` variants | §2 (E/S steps) + house link |

## Competitor map (fetched 2026-07-14)

| Result | Type | Has | Lacks |
|---|---|---|---|
| PubMed 10964998 (DR95, #2, 886 traffic) | Abstract only | The canonical citation | Everything — it's an abstract |
| Oxford Academic — Baile et al. 2000 (DR92, #7) | The original paper | The protocol itself | Paywalled reading experience; 26 years old; no scripts |
| UBC PDF (DR61, #4, 257 traffic) | Teaching PDF | Six steps, tidy | PDF; no scripts; no training guidance |
| MD Anderson PDF (DR83, #5) | Slide deck PDF | Six steps | Same |
| Wikipedia SPIKES (DR97, #6) | Wiki | Six steps + a criticism section | No scripts, no recency, no practice guidance |
| PMC — 25 years of SPIKES (DR95, #9, 0 traffic) | 2026 journal reflection | Telehealth + EHR-portal era analysis; training-works evidence | Academic register; invisible (0 traffic) — **our best source, nobody's competitor** |

**Consensus map:** six steps (all) · origin (most) · criticisms (Wikipedia only) · scripts (NOBODY) · modern/telehealth context (only the invisible 2026 paper) · how to train a team (NOBODY).

## Cannibalization verdict: CLEAR

Checked live sitemap + `brand/blog-index.md` (2026-07-14). `role-play-scenarios-healthcare` mentions SPIKES in **one sentence** under scenario #2 ("A warning shot before the news — the move at the heart of the widely used SPIKES protocol…") and links out to PubMed. That's a mention, not coverage → it becomes a **reciprocal internal link** (and we should re-point that outbound PubMed link at our own article at stage 09). `how-to-deal-with-angry-patients` and `conflict-resolution-in-healthcare` cover a different conversation (anger/conflict, not bad news). `therapeutic-communication` covers technique, not this protocol. No overlap.

## Internal-link map (TOFU: editorial cap 4–5; `/library` + `/library/*` are HOUSE links, exempt)

- **To (editorial, 4):** `communication-in-healthcare` (TOFU hub), `therapeutic-communication` (lateral — the technique layer under the protocol), `role-play-scenarios-healthcare` (lateral — where to practise it), `ai-roleplay-training-healthcare` (the single down-funnel link, in §5, framed as how practice tooling works incl. limits).
- **To (house, at point of need):** `/library/difficult-conversations` (category — the front door), `/library/difficult-conversations/deliver-a-serious-diagnosis-spikes` (the literal SPIKES scenario), `break-difficult-news-to-a-family`, `tell-a-family-hard-news-gently`, `talk-a-family-through-goals-of-care`, `introduce-hospice-when-a-family-resists`. CTA band → `/library`.
- **From (reciprocal TODO at 09):** `role-play-scenarios-healthcare` (swap the outbound PubMed link for ours), `communication-in-healthcare`, `therapeutic-communication`, `conflict-resolution-in-healthcare`.

## External sources (T1 — cap 4)

1. **Baile WF, Buckman R, Lenzi R, Glober G, Beale EA, Kudelka AP. "SPIKES — A Six-Step Protocol for Delivering Bad News: Application to the Patient with Cancer." The Oncologist 5(4):302–311 (2000).** `https://academic.oup.com/oncolo/article/5/4/302/6386019` — the canonical origin. T1.
2. **McCollom J, Tsang M. "Reflecting on 25 years of SPIKES: bad news communication in our modern era." The Oncologist 31(4), oyag064 (2026).** `https://pmc.ncbi.nlm.nih.gov/articles/PMC12990979/` — freshness + training-effectiveness evidence. T1. **Verified by fetch.**
3. (Optional) ONS — "SPIKES: A Framework for Breaking Bad News to Patients With Cancer" — professional-body framing. T1/T2. Use only if a 3rd is needed.
Cap: 4. Do not link Wikipedia (chase-the-chain rule) — its criticism points are attributed to the primary literature instead.

## Length tier

**Tier A — no real content-matched competition** (page 1 = abstracts, PDFs, a paywalled 2000 paper, a wiki; zero practitioner articles) → **1,000–1,800 words.** Stage 03 sets the number.

## Metrics table (Ahrefs US, 2026-07-14)

| Keyword | Vol | KD | TP | Parent | Features |
|---|---|---|---|---|---|
| spikes protocol | 1,000 | 7 | 900 | itself | ai_overview, question, video, image |
| breaking bad news | 450 | 8 | 150 | itself | ai_overview, question, video |
| spikes framework | 100 | 3 | 900 | spikes protocol | image, question |
| spikes protocol breaking bad news | 70 | — | — | — | — |
| delivering bad news to patients | 20 | 0 | 60 | how to deliver bad news | ai_overview, question |
| communicating bad news | 20 | — | — | — | — |
| how to break bad news to a patient | 10 | 3 | 150 | breaking bad news | ai_overview, question |
