# SKILL 01b: Voice of Customer (optional stage — public + already-mined sources)

**Input:** `00-brief.md`, `01-research.md`
**Output:** `articles/<slug>/01b-voc.md`
**When:** after research, before the outline — for any article whose reader is a buyer persona (DON, quality/PX leader, L&D, program director, practice/ops manager). Skip for purely clinical skill explainers if nothing surfaces.

Purpose: the one source of information gain competitors cannot copy — how real healthcare buyers phrase this problem, in their own words. This is what makes E-E-A-T's first E (*experience*) true instead of performed.

> **No transcript search.** Trainio has no demo/sales-call transcripts of its own yet, so this stage does NOT search any meeting-transcripts MCP (those recordings are EducateMe's, a different product). When Trainio has its own recorded calls, restore a transcript-search step here.

## Sources (in priority order)

1. **The healthcare demo-mine distillates (already extracted — reuse, don't re-search).** One-time mining of healthcare-prospect conversations has already been distilled into: `content-plan/intent-research-*.md`, prior articles' `01b-voc.md` files, and the buyer-language notes in `articles/*/01-research.md` (e.g. "practice with difficult clients before they're in clinic," "staff pass the module and freeze in the real conversation," "the 12 most common customer questions"). Pull from these files; do not query external tools for them.
2. **Reddit / community phrasing** — reuse the practitioner-vocabulary read from 01 (r/nursing, r/physicianassistant, r/socialwork, r/Training, r/instructionaldesign): how the persona names the pain, in their words.
3. **Public reviews (G2 / Capterra / app stores)** — reviews of the tools this buyer already uses (compliance training platforms, de-escalation programs): recurring complaints and wish-list language are legitimate, quotable-as-paraphrase VoC.

## Process

1. Search the sources above for the article's topic and its synonyms + the persona's own vocabulary from 01.
2. **Extract:**
   - **The phrasing** — the exact words buyers/practitioners use for the pain. Buyer vocabulary beats keyword-tool vocabulary in headers and intros.
   - **Quote candidates** — 1–3 lines usable (anonymized/paraphrased) in the article: "a director of nursing running three facilities told us…". Record the source file/URL + date for the audit trail (audit trail stays in this file — never in the article).
   - **Objections & misconceptions** — these become FAQ entries and "common mistakes" sections.
   - **Unprompted questions** — anything the fan-out matrix (01 Step 5) missed → add it to the matrix.
3. **Write `01b-voc.md`:** language patterns table (their words ↔ our keyword), quote candidates with sources, objections list, matrix additions.

## Rules

- **Anonymize always** — role + context ("a DON at a 120-bed SNF"), never names/organizations, nothing that identifies a person or company. When in doubt, generalize further or drop it.
- **Attribution honesty:** demo-mine quotes are what healthcare *buyers/prospects* told us in conversations — market evidence. Never present them as Trainio-customer results, and never attribute another vendor's outcome to Trainio.
- **Never fabricate or embellish a quote.** Paraphrase is fine if marked as paraphrase. A made-up "customer quote" violates config hard rule 4 and poisons the whole E-E-A-T play.
- **Nothing relevant found:** write the file with `## NONE FOUND: <what was searched>` and continue — this stage degrades gracefully, never blocks.

## Quality bar

One genuinely usable quote or phrasing insight beats ten weak ones. If VoC changed nothing about the outline, say so honestly — the stage still documented that we looked.
