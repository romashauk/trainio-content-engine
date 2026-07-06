# SKILL 05b: Humanize

**Input:** `05-draft.md`, `examples/articles/` if present
**Output:** `articles/<slug>/05b-humanized.md` + a change log at the bottom (what was edited and why — this is how you audit the pass)

Purpose: strip the statistical fingerprints of AI writing and put a human pulse back in. Runs on the full draft AFTER drafting, BEFORE citations — so facts and links get verified on near-final prose.

## Protected zones (do NOT humanize)

- **Direct-answer blocks** (40–60 word answers under question H2s) and **quotable definitions** — these are surgical by design (`engine/aeo.md`). Humanize around them, never inside.
- All markers: `[LINK: …]`, `[CTA-SLOT: …]`, `[CLAIM-CHECK]`, `[IMAGE: …]` — keep verbatim.
- Facts and numbers — rephrasing a claim must never change what it claims.

## Pass 1 — Kill the AI tells

1. **Banned vocabulary:** delve, leverage (as a verb), robust, seamless, crucial, pivotal, vital, landscape, realm, navigate (metaphorically), unlock, harness, elevate, supercharge, game-changer, "in today's … world", "it's important to note", "it's worth mentioning", "let's dive in", "whether you're a X or a Y", "isn't just about X — it's about Y". Replace with plain words or cut.
2. **Transition spam:** Moreover / Furthermore / Additionally / In conclusion — a human just starts the next sentence. Max one formal transition per section.
3. **Rule-of-three addiction:** AI writes triads compulsively ("fast, reliable, and scalable"). Break most of them — keep one item, or use two, or five.
4. **Summary-itis:** delete sentences that restate what the section just said. The reader was there.
5. **Hedging stacks:** "can potentially help to" → "helps". One qualifier max per claim, and only when the claim is genuinely uncertain.
6. **Em-dash and colon overuse**, perfectly parallel header phrasing, adjective stacking — thin them out.

## Pass 2 — Add the human pulse

1. **Burstiness:** vary sentence length deliberately. Follow a long sentence with a short one. Fragments are legal. So is starting with "And" or "But".
2. **Take positions.** A human writer has opinions: "Most teams overdo this step." "Skip the tool if you publish less than weekly." One clear judgment call per major section minimum — drawn from the research, not invented.
3. **Specifics over generics:** "a 14-person B2B team" beats "many businesses"; 37% beats "a significant portion". Pull specifics from `01-research.md`; never fabricate them.
4. **Asides:** occasional parentheticals and direct address ("yes, even if you hate spreadsheets") — sparingly, where the voice samples support it.
5. **Voice match:** if `examples/articles/` has samples, the humanized draft should be indistinguishable in rhythm and quirks from them. Re-read one sample before this pass.
6. **Anti-symmetry:** identical-shaped sections are the strongest surviving AI tell. Scan the article's silhouette — if every H2 runs ~3 paragraphs of ~3 sentences, break it: let one section be a tight 80 words, another carry a long worked example, one open with the quote instead of exposition. Same for H3 runs (six techniques ≠ six identical paragraph shapes). Protected zones (direct answers, definitions) stay surgical; vary everything around them.

## Pass 3 — The read-aloud test

Read the full article as if speaking it to one person. Anything you'd never say out loud gets rewritten until you would. This catches what rules miss.

## Quality bar

Run a final scan: zero banned phrases, sentence-length variance visible in every section, at least one genuine opinion per major section, all protected zones untouched. Log every change category in the change log with counts (e.g., "triads broken: 6").
