# SKILL 01: Research (Ahrefs-driven)

**Input:** `00-brief.md`
**Output:** `articles/<slug>/01-research.md` — the master research report that anchors everything downstream
**Standards:** `engine/funnel.md`, `engine/aeo.md`, `engine/linking.md`

## Account facts (read once)

- **Ahrefs MCP** is the primary data source. Default **country = `us`** unless the brief says otherwise.
- **`trainio.ai` IS a tracked Ahrefs project — `project_id 9983396`** (connected 2026-06-17). Caveats while it's young:
  - **GSC is connected but has no data yet** (near-zero impressions / backfill). Use `gsc-keywords` / `gsc-pages` / `gsc-anonymous-queries` once data appears — they become the best source for striking-distance queries (pos 5–20), cannibalization, and internal-link targets. Until then, fall back to **Site Explorer** (target `trainio.ai`).
  - **Rank Tracker has 0 keywords.** After publishing a cluster, add its target keywords to the project so positions are tracked (measurement, not research).
- **Trainio's Domain Rating ≈ 1.4** (essentially no link authority, 2026-06). This is the single most important constraint: Trainio **cannot** out-rank DR-70+ SERPs head-on. Win on low KD, weak SERPs, long-tail, a product/practice angle, and especially **AEO/GEO** (answer-engine citation depends less on domain authority).
- **Brand Radar (GEO)** may be gated on the current "Lite" plan — try it; if it errors, fall back to reading the **AI Overview directly from `serp-overview`** + manual assistant checks. Don't block the pipeline on it.
- **Always call the `doc` tool before a tool's first use** in a run (it returns the real input schema). Monetary fields are in **USD cents** (÷100). If a response says "render with `render-...`", that's for display only — research can read the JSON directly.
- **Units are cheap** (budget 100k/mo). Be efficient anyway: **batch the keyword shortlist into one `keywords-explorer-overview` call**; only run `serp-overview` for the chosen primary (+ at most 1–2 cluster heads).

### Ahrefs tool cheat-sheet (exact MCP tools)
| Job | Tool | Key `select` fields |
|---|---|---|
| Metrics for a keyword set | `keywords-explorer-overview` | `keyword,volume,difficulty,traffic_potential,parent_topic,parent_volume,intents,serp_features,cpc` |
| Expand the universe | `keywords-explorer-matching-terms`, `keywords-explorer-related-terms`, `keywords-explorer-search-suggestions` | `keyword,volume,difficulty,intents,serp_features` |
| SERP / competitors | `serp-overview` (`top_positions:10`) | `position,type,url,title,domain_rating,url_rating,backlinks,refdomains,traffic,page_type,top_keyword,top_keyword_volume` |
| Our domain's strength | `site-explorer-domain-rating` (target `trainio.ai`) | `domain_rating` |
| Our existing coverage | `site-explorer-organic-keywords` / `site-explorer-top-pages` (target `trainio.ai`) | `keyword,best_position,url` / `url,traffic,top_keyword` |
| Our first-party queries (when GSC has data) | `gsc-keywords` / `gsc-anonymous-queries` (`project_id 9983396`, `date_from`) | `keyword,clicks,impressions,ctr,position,top_url` |
| GEO (optional) | `brand-radar-ai-responses-entities` | `prompt,response,citations,brand,volume` |

---

## Step 1 — Build the keyword universe & metrics

1. From the brief's primary keyword, expand with `keywords-explorer-matching-terms` (terms containing the seed), `keywords-explorer-related-terms` ("also rank for" / "also talk about"), and `keywords-explorer-search-suggestions`. Collect ~20–40 candidates.
2. Run **one batched** `keywords-explorer-overview` on the shortlist (comma-separated `keywords`), `order_by: volume:desc`.
3. Read each row:
   - **`parent_topic` ≠ keyword** → a broader umbrella may capture more traffic from one page. Record both; decide the real target in Step 2.
   - **`traffic_potential` ≫ `volume`** → the winning page ranks for many terms; the topic is worth more than its head volume.
   - **`intents`** (informational / commercial / transactional / branded) → first funnel read.
   - **`serp_features`** → AEO/GEO flags: `snippet` (featured snippet), `question` (PAA), `ai_overview` (+`ai_overview_sitelink`), `video`. Carry these into Steps 4–5.

## Step 2 — Pick the primary keyword + the real target

- Choose the keyword that best matches the brief's **user context** (context outrules raw volume — note any conflict).
- If `parent_topic` has materially higher `parent_volume`/`traffic_potential` and the same intent, **target the parent topic** with this article and treat the seed as a section. State the decision and why.
- List the **supporting cluster keywords** (from Step 1) the page should also rank for → these seed H2/H3 coverage in stage 03.

## Step 3 — Winnability check (young-domain reality)

- **Anchor: trainio.ai DR ≈ 1.4** (re-check occasionally via `site-explorer-domain-rating`). Compare to the **top-10 `domain_rating` spread** from Step 4's SERP pull.
  - Green light: `difficulty ≤ ~10` **and** the top 10 contains weak/thin pages or DR<40 results we can out-precise.
  - Caution: a wall of DR70+ generic guides (e.g. "nurse communication skills" → Purdue/NIH/journals) → **don't fight head-on.** Win on a **long-tail variant, a sharper angle (practice/training/product), a specific sub-question, or AEO/GEO capture** instead. Record the call honestly — at DR 1.4, "we'll just rank for the head term" is not a plan.

## Step 4 — SERP & competitor analysis (the chosen primary)

Run `serp-overview` (`top_positions:10`) and read:
- **`page_type`** distribution → the **winning format** (`/Article/Tutorial_or_Guide` = guide; `/Article/Comparison` = comparison; product/pricing types = BOFU). Stage 03 matches the format and beats it on precision + freshness + first-hand evidence.
- **`domain_rating`** spread → the authority wall (feeds Step 3).
- **`type`** array → SERP features in position order: `snippet`, `question`, `ai_overview`(+`ai_overview_sitelink`), `video`, etc.
- **`top_keyword` / `top_keyword_volume`** per result → the term actually driving each page's traffic (often the parent) → confirms the true target.
- **Funnel confirmation (SERP wins over the brief's hypothesis):** explainers/guides → TOFU; comparisons/"best"/listicles → MOFU; product/pricing/docs/reviews → BOFU. Record confirmed stage + reasoning.

## Step 5 — AEO targets: the query fan-out matrix (snippet + PAA + sub-questions)

AI Overviews don't answer one query — they synthesize a **cluster of sub-questions** (the "fan-out"). The page that answers the whole fan-out is the page that gets cited. Build the matrix:

1. If a `snippet` is present: record the holder + format (paragraph / list / table) and its gist → stage 03 targets that exact format; stage 05 beats it on precision/recency.
2. Collect every sub-question you can find: **PAA questions** from `serp-overview` `type:question` rows; **question-form keywords** from Step 1 (how/what/why/can/does/is/vs); questions visible in competitor H2s (Step 7); and — where the topic is practitioner-heavy — how people phrase it on **Reddit/forums** (a quick web search: `<topic> site:reddit.com`). Aim for the full set, typically 6–15 sub-questions.
3. Output the **fan-out matrix** — a table: `sub-question → source (PAA/keyword/competitor/Reddit) → planned home (section H2/H3, FAQ, or "reject: <why>")`. The "planned home" column is filled at stage 03; research just enumerates.
4. Group into **3–6 question themes**; mark which become question-H2s vs. FAQ vs. inline answers. Each answered one gets a 40–60-word direct answer in the draft (`engine/aeo.md`). No FAQ spam — rejecting a sub-question is legal, ignoring one is not.

## Step 6 — GEO targets (AI Overview / Brand Radar)

- If `serp-overview` shows `ai_overview`: capture the **`ai_overview_sitelink` cited URLs** — these reveal the **source pattern AI cites** for the query (e.g., university blogs + a peer-reviewed journal). To earn citation, match that source type's structure, inline attribution, and recency, and be more precise. Note whether the cited set is a high-authority wall or has citable gaps we can fill.
- Optional: `brand-radar-ai-responses-entities` for the topic's prompts → who AI assistants cite, and Trainio's share of voice vs. competitors. If the plan blocks it, rely on the SERP AI-Overview read.

## Step 7 — Competitor content + gap analysis (web)

1. Fetch the top 5–8 organic URLs from `serp-overview`. For each: title, H2/H3 skeleton, 3–5-sentence summary, anything unique (data, framework, example, tool), and who they cite vs. leave unsourced.
2. **Consensus map:** topic × which results cover it.
3. **Gap analysis (information gain):** subtopics missing/weak across ALL results, outdated or second-hand data we can source better, absent examples, unanswered question themes. **This list is what makes our article beat the SERP, not remix it.**
3b. **The page-1 gap (required, one sentence):** name the ONE specific thing every ranking page misses or gets wrong — stale data (e.g., the retired 2024 HCAHPS domains all competitors still list), an unanswered fan-out question, a missing practitioner reality. This sentence becomes the article's angle. If you can't name one, the topic is a remix — re-scope or flag it at the checkpoint.
4. **Sources/stats:** harvest authoritative results (.gov, journals, the AI-Overview-cited pages) for inline-attributed claims. Never invent a statistic (`engine/config.md` hard rule 4).

## Step 8 — Own-site coverage & internal-link map

- **First-party (preferred, once GSC has data):** `gsc-keywords` (`project_id 9983396`) → queries Trainio already gets impressions for. Striking-distance queries (position 5–20) are prime targets; a query already mapped to a URL flags **cannibalization** (consolidate, don't duplicate) and an **internal-link source**.
- **Until GSC populates:** `site-explorer-organic-keywords` / `top-pages` for `trainio.ai`: does Trainio already rank for/near this keyword? If yes → **consolidate or differentiate, don't cannibalize**; note the existing URL.
- **Cannibalization gate (hard rule):** also check the live blog list itself (Sanity/live sitemap — not just Ahrefs, which lags). If an existing article targets the same intent, STOP and flag at the checkpoint — the right move may be an update or a merged section, not a new article. (Learned 2026-06-19: de-escalation-techniques vs. de-escalation-training shipped as near-duplicates because nothing checked.)
- Build the internal-link plan from `brand/site.md` (hub + spokes + solutions LPs): pages to link **from** (existing rankers) and **to** (cluster hub/spokes). Feeds stage 02 references + stage 06 linking.

## Funnel-specific lens (run the one matching the confirmed stage)

- **TOFU:** consensus definition + where competitors hedge (our quotable "X is …" must be sharper); misconceptions; the "why now".
- **MOFU:** the evaluation criteria every ranking page uses; the option set; decision factors no result covers; real pricing/benchmark sources.
- **BOFU:** objections/risks raised anywhere (reviews, forums, PAA); proof types that rank (case studies, benchmarks); implementation specifics competitors gloss over.

## Output / Verdict (top of `01-research.md`)

- **Confirmed funnel stage + intent** (corrections to the brief noted).
- **Primary keyword + real target** (exact vs parent) + **supporting cluster keywords**.
- **Winnability verdict** vs the SERP DR wall + the chosen angle.
- **Snippet play** (target format) and **GEO play** (AI-Overview citation pattern; chase or skip).
- **The fan-out matrix** (sub-question → source → planned home) and **question themes** (FAQ candidates).
- **The page-1 gap** (one sentence — the angle) and **3 strongest information-gain opportunities**, incl. which gain elements are feasible (VoC quote / product data / coined framework / original mini-analysis — see `skills/01b-voc.md` and stage 03's gain gate).
- **Cannibalization verdict** (checked against the live blog, not just Ahrefs).
- **Internal-link map** (from / to).
- **Length tier** (`brand/guidelines/content_guidelines.md` §Length): count the **real competitors** (content-matched page-1 articles only — not directories/stubs/forums) and the **median word count of the top 3** → **Tier A/B/C** → target range. Record it as `Tier <A|B|C> — <n> real competitors, median ~<w>w → target <lo>–<hi>` (hard cap 2,500). Stage 03 turns this into the front-matter `word_count` number with visible arithmetic.
- **Metrics table** for the shortlist (kw, volume, KD, TP, parent, intent, SERP features).

## Quality bar

Another writer could outline the article from this report alone. Every metric cited names its source (Ahrefs tool + date). If a page can't be fetched or a tool is unavailable, note it and proceed — 4 analyzed results beat 8 skimmed ones, and a partial Ahrefs read beats a blocked pipeline.
