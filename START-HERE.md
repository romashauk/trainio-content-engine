# 👋 Start Here — Trainio Blog Content Engine

The friendly guide for the **content team**. No technical background needed. If you can type a request in plain English and click "approve," you can run this.

> **What is this?** A guided system that researches, writes, and publishes Trainio blog articles. You talk to Claude in plain English; it does the research, writing, and publishing to **Sanity** (our CMS), and **stops for your approval at every important step**. Nothing goes live without you saying yes.

---

## 📝 The one thing you do

| You want to… | You type this to Claude | What you get |
|---|---|---|
| **Write a new article** | `blog pipeline: <topic or keyword>` | A finished draft, saved in **Sanity as a draft** for your review |

> The engine writes new articles. Updating live articles (a "refresh" flow) isn't set up yet.

---

## 🖐️ The golden rule: you're always in control

The engine **pauses and waits for you** at each key decision, and shows you exactly what it's about to do. Read it, then reply "approved" / "go ahead" — or ask for changes in plain English. You'll see **three pauses**:

1. **After research** — Claude shows the keyword, the competitors, the angle, and the "gap" it will fill. Approve or redirect.
2. **After the outline** — the structure, the length target, and the one thing we'll say that no competitor has. Approve or adjust.
3. **After the final draft** — the complete article. Read it. Only after you approve does it compile and save to Sanity.

Publishing **live** is a **separate, final yes** after you've reviewed the draft in Sanity Studio.

---

## ✍️ How to write a new article

1. Open this project in **Claude Code**.
2. Type your request with any direction you have:
   ```
   blog pipeline: nursing competency assessment
   context: aim at directors of nursing; tie it to accreditation/competency records;
   don't overpromise — Trainio is practice + records, not an LMS
   ```
3. **Wait at the research pause** → approve or redirect.
4. **Wait at the outline pause** → check the structure + length → approve.
5. **Wait at the draft pause** → read the full article → approve.
6. Claude compiles it, generates the cover/thumbnail/interactive, and **saves it to Sanity as a draft**, then gives you the Studio link.
7. Review it in Studio. When happy, tell Claude to **publish live** — the final yes.

You don't need to know the stages. If you're curious, the full flow is in [`engine/pipeline.md`](engine/pipeline.md); the writing rules live in [`brand/guidelines/`](brand/guidelines/).

---

## ⭐ Best practices (what makes the output good)

- **Give direction, not just a keyword.** The `context:` line shapes the article — audience, angle, things to avoid. A little guidance goes a long way.
- **Read at the pauses; don't rubber-stamp.** The research pause and the draft are where a human catches what the AI can't.
- **Match the reader.** Trainio speaks to healthcare operators (DONs, quality leaders, program directors) — every article should serve a specific buyer, not "healthcare" in general.
- **Be honest about the product.** House rule: Trainio is practice + competency records, not an LMS; HIPAA/BAAs are Enterprise-only; the only scale claim is "1,000+ scenarios." The guidelines enforce this.
- **Facts get verified, claims get sourced.** Every stat is checked against a primary source (CMS, OSHA, NIH, the Joint Commission) before it's written.
- **One topic per article.** If a keyword overlaps an existing post, Claude will flag it — the right move may be to improve the existing one, not add a duplicate. (The live corpus is in [`brand/blog-index.md`](brand/blog-index.md).)
- **Trust the length guidance.** The engine sizes each article to its competition, with a **2,500-word hard cap**. Longer isn't better.
- **When in doubt, just ask.** "Is this ready to publish?", "Does this overlap an existing post?", "Show me the draft" — plain English always works.

---

## 🔧 For the technical reader
- Full pipeline + checkpoints: [`engine/pipeline.md`](engine/pipeline.md)
- Publishing (Sanity, own-script): [`engine/config.md`](engine/config.md), [`engine/sanity-schema.md`](engine/sanity-schema.md)
- Quality gate before compile: `node engine/lint-article.js articles/<slug>/article-final.md`
- Standards: [`engine/funnel.md`](engine/funnel.md) · [`engine/aeo.md`](engine/aeo.md) · [`engine/linking.md`](engine/linking.md) · [`engine/templates/`](engine/templates/)
