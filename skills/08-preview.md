# SKILL 08: Preview — ⛔ DEPRECATED 2026-06-12

> Per user directive, the pipeline no longer produces `08-preview.html`. Deliverables are `article-final.md` + `07-seo.md` only (see `engine/config.md`). Skip this stage entirely. The file is kept for reference in case previews are reinstated.

# SKILL 08: Preview (inactive)

**Input:** `07-seo.md` (the "Final SEO text" section), `brand/preview.css` if present
**Output:** `articles/<slug>/08-preview.html`

Purpose: nobody sanity-checks markdown well. Render the article as a readable web page for a realistic read-through.

## Process

1. Convert the final SEO text to a single self-contained HTML file (inline CSS, no external dependencies).
2. Styling: if `brand/preview.css` exists, inline it. Otherwise use a clean neutral blog layout: ~680px column, 18px body, 1.6 line height, clear H2/H3 hierarchy, styled tables and blockquotes, visible link styling.
3. Render `[IMAGE: …]` markers as grey placeholder boxes with the description text, and `[CTA-SLOT/INTERNAL-LINK: …]` markers as yellow-highlighted notes — they must be impossible to miss in review.
4. Show title tag + meta description at the top in a bordered "SERP snippet" box, so they get reviewed too.
5. Append a **link audit footer**: render the link audit table from `06-cited-draft.md` (anchor → target → internal/external → funnel direction → tier) so linking gets reviewed at a glance alongside the article.
6. Tell the user the file path and to open it in a browser.

## Quality bar

The HTML opens with no console errors and reads like a real blog post, not a markdown dump.
