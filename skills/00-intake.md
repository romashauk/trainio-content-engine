# SKILL 00: Intake

**Input:** keyword + optional context from the trigger
**Output:** `articles/<slug>/00-brief.md`
**Standards:** `engine/funnel.md`

## Process

1. Create the article folder.
2. Write the brief with these sections:
   - **Primary keyword** — exactly as given
   - **User context** — verbatim, every sentence. This is the highest-authority input in the whole pipeline; later stages must honor it over their own defaults.
   - **Funnel stage hypothesis** — TOFU / MOFU / BOFU per `engine/funnel.md`, with one line of reasoning. Stage 01 confirms or corrects it against the SERP.
   - **Intent hypothesis** — informational / commercial / comparison / how-to
   - **Audience** — from context if given, else config default
   - **Success definition** — use the funnel stage's reader-value test from `engine/funnel.md` ("could they explain it / shortlist / start today?"), made specific to this keyword.
3. If the keyword is ambiguous (two plausible meanings, or could sit at two funnel stages with different articles), ask the user now — not after 8 minutes of pipeline work.

## Quality bar

The brief fits on one screen. No padding, no restating the obvious.
