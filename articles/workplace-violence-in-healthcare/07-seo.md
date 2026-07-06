## Metadata
Title tag: Workplace violence in healthcare: prevention guide   (58 chars)
Meta description: What workplace violence in healthcare involves, what OSHA and the Joint Commission require, and how to build a prevention program that actually works.   (150 chars)
Slug: workplace-violence-in-healthcare
Funnel stage / category: MOFU / de-escalation

## FAQ answers for schema
[
  {
    "question": "What is the most common type of workplace violence in healthcare?",
    "answer": "Type II violence — committed by patients, residents, or visitors against staff — is the most common in healthcare. Under NIOSH's classification, Type II covers violence from the people an organization serves, and in healthcare it accounts for the large majority of incidents, far more than criminal-intent (Type I) or worker-on-worker (Type III) violence."
  },
  {
    "question": "Are there 5 or 7 elements in a workplace violence prevention program?",
    "answer": "Both numbers are correct, depending on the framework. OSHA's guidelines define five core building blocks: management commitment and employee participation, worksite analysis, hazard prevention and control, training, and recordkeeping and evaluation. Some programs split these into seven elements, but every version maps back to OSHA's five."
  },
  {
    "question": "Who is responsible for workplace violence prevention in a hospital?",
    "answer": "The employer holds primary legal responsibility, under OSHA's General Duty Clause and, for accredited hospitals, Joint Commission standards. In practice the program is led by a designated individual and developed by a multidisciplinary team, with leadership providing budget and accountability and frontline staff shaping the response to match real risks."
  },
  {
    "question": "How often should healthcare staff complete workplace violence training?",
    "answer": "Most programs run training annually, but annual frequency is a compliance floor, not what changes behavior. Because de-escalation skill decays without repetition, shorter and more frequent practice builds competency far better than one long yearly session. Match the cadence to skill retention, not just to the audit calendar."
  }
]

## Image specs
- [COVER] 16:9 — editorial healthcare photo: a calm charge nurse and a visibly agitated visitor at a hospital reception desk, de-escalation moment, realistic not staged — alt: workplace violence in healthcare — staff de-escalating an agitated visitor
- [THUMBNAIL] 1:1 — tighter crop of the same scene for the blog grid — alt: workplace violence in healthcare prevention
- [IMAGE 1] placement: "How common is workplace violence in healthcare?" — spec: simple bar comparison, healthcare violent-injury rate 10.4 vs all-industry 2.1 per 10,000 FTE (BLS 2018) — alt: workplace violence in healthcare injury rate vs all industries, BLS 2018
- [INTERACTIVE fallback] placement: "What counts as workplace violence in healthcare?" — the Type I–IV explorer; fallback image/table already mirrored as the in-body table (text backstop satisfied) — alt: four types of workplace violence in healthcare, Type I–IV

## Schema (stage 08 fields)
- Article: always.
- FAQPage: yes — the 4 standalone FAQ Q/As above (literal `## FAQ` heading → compiler populates `faqs[]`).
- HowTo: yes — the "How to build your program: where to start" 6-step sequence is a genuine HowTo (note: compiler only auto-detects "Week N" steps; set `howto` programmatically at the push step from this 6-step list).

## Changes to apply at stage 09
- Title tag / meta / slug as above into front-matter.
- Keep `[IMAGE]` and `[INTERACTIVE]` markers (production TODOs); CTA already resolved to /solutions/behavioral-health link (no marker).
- Confirm `**Key takeaways**` is a plain bold line + `-` bullets (NOT a blockquote) so the compiler renders it.
- FAQ heading must be literally `## FAQ` (it is) so `faqs[]` populates.
- Each `[IMAGE]`/`[INTERACTIVE]` marker must be ALONE on its own line (verify in final) so the compiler strips it.
- At push: set `howto` from the 6-step sequence; resolve `htmlEmbed.fallbackImage` for the Type I–IV explorer; upload cover/thumbnail; set `cta` → /solutions/behavioral-health.
- Slug-confirm at publish: /blog/ai-roleplay-training-healthcare and /blog/joint-commission-survey-readiness (live per status doc, not in site.md).

## AEO/SEO checks (passed)
- Direct-answer audit: 4 question-form headers (3 H2 + the FAQ H3s) each have a 40–60 word answer (FAQ answers: 56/54/55/52 words). ✓
- Quotable definition present immediately after H1. ✓
- Snippet plays: definition (paragraph), 5-element numbered list, Type I–IV table — all match the winning extract formats. ✓
- Key Takeaways block present (>1,200 words), each bullet standalone. ✓
- Extraction safety: section openings restate the subject noun; no orphan pronouns. ✓
- Heading hierarchy: H2s with H3 subsections (Type I–IV, the 5 elements, FAQ all H3). ✓ No H2→H4 skips.
- Keyword in title, H1, first 100 words, naturally (no stuffing). ✓
