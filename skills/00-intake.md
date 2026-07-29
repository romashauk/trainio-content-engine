# SKILL 00: Intake

**Input:** keyword + optional context from the trigger
**Output:** `articles/<slug>/00-brief.md`
**Standards:** `engine/funnel.md`

## Process

1. **Check `brand/blog-index.md` before creating anything.** If the keyword is already covered by a live post, stop and flag the cannibalisation risk — the right move may be a refresh, not a new article. Then create the article folder; if it already exists, stop and ask.
2. Write the brief with these sections:
   - **Primary keyword** — exactly as given
   - **User context** — verbatim, every sentence. This is the highest-authority input in the whole pipeline; later stages must honor it over their own defaults.
   - **Funnel stage hypothesis** — TOFU / MOFU / BOFU per `engine/funnel.md`, with one line of reasoning. Stage 01 confirms or corrects it against the SERP.
   - **Intent hypothesis** — informational / commercial / comparison / how-to
   - **Reader ICP** — which buyer from `brand/products.md`'s ICP table this article is for (behavioral health, senior living, patient access, home care/hospice, dental, pharmacy — or explicitly setting-agnostic), what they're judged on, and therefore which `/solutions/<setting>` LP is the conversion destination. Stages 04/05 write the positioning from this line.
   - **Persona gate** — confirm the searcher IS the buyer, not an adjacent audience. If the person typing this query can't buy or champion Trainio (students, job-seekers, patients themselves), say so here and stop — an adjacent-audience topic fails before research, not after.
   - **Author** — the named byline this article ships under (stage 05 requires it; no anonymous articles).
   - **Success definition** — use the funnel stage's reader-value test from `engine/funnel.md` ("could they explain it / shortlist / start today?"), made specific to this keyword.
3. If the keyword is ambiguous (two plausible meanings, or could sit at two funnel stages with different articles), ask the user now — not after 8 minutes of pipeline work.
4. **Lane check:** if the keyword sits in LMS territory ("best LMS", "<vendor> alternatives", LMS comparisons, learning-platform buyer queries), stop. That's EducateMe's lane — Trainio is a practice layer, not an LMS.

## Quality bar

The brief fits on one screen. No padding, no restating the obvious.
