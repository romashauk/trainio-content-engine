# SKILL 01b: Voice of Customer (optional stage — run when transcripts are available)

**Input:** `00-brief.md`, `01-research.md`
**Output:** `articles/<slug>/01b-voc.md`
**When:** after research, before the outline — for any article whose reader is a buyer persona we actually talk to (DON, quality/PX leader, L&D, program director). Skip for purely clinical skill explainers if nothing surfaces.

Purpose: the one source of information gain competitors cannot copy — how real healthcare buyers phrase this problem, in their own words. This is what makes E-E-A-T's first E (*experience*) true instead of performed.

## Process

1. **Search the connected meeting-transcripts MCP** (sales discovery / customer calls): query the article's topic and its synonyms (e.g., for HCAHPS: "HCAHPS", "patient experience scores", "survey scores"; for workplace violence: "violence", "aggressive patients", "staff safety"). Also try the persona's own vocabulary from 01's Reddit read.
2. **Extract, per relevant hit:**
   - **The phrasing** — the exact words the buyer used for the pain ("we script it, and it lasts about a month"). Buyer vocabulary beats keyword-tool vocabulary in headers and intros.
   - **Quote candidates** — 1–3 lines usable (anonymized) in the article: "a director of nursing running three facilities told us…". Record source call + date for the audit trail.
   - **Objections & misconceptions** — what they believed before the call; these become FAQ entries and "common mistakes" sections.
   - **Unprompted questions** — anything they asked that the fan-out matrix (01 Step 5) missed → add it to the matrix.
3. **Write `01b-voc.md`:** language patterns table (their words ↔ our keyword), quote candidates with sources, objections list, matrix additions.

## Rules

- **Anonymize always** — role + context ("a DON at a 120-bed SNF"), never names/organizations, nothing that identifies a customer. When in doubt, generalize further or drop it.
- **Never fabricate or embellish a quote.** Paraphrase is fine if marked as paraphrase. A made-up "customer quote" violates config hard rule 4 and poisons the whole E-E-A-T play.
- **Tool unavailable / nothing relevant found:** write the file with `## NONE FOUND: <what was searched>` and continue — this stage degrades gracefully, never blocks.

## Quality bar

One genuinely usable quote or phrasing insight beats ten weak ones. If the transcripts changed nothing about the outline, say so honestly — the stage still documented that we looked.
