# Brand folder (empty by design)

The engine is brand-agnostic. Drop brand assets here when ready; stages pick them up automatically — no skill edits needed.

Expected files (all optional):

- `products.md` — product/feature list with one-line use cases → used by stage 04 (Annotation) to map product mentions into outlines
- `style-guide.md` — writing voice rules → overrides defaults in stage 05 (Draft)
- `site.md` — site URL + sitemap or list of published articles → used by stage 02 (References) and stage 06 (internal linking)
- `tone-examples/` — 3–10 published articles in your voice → the model infers voice from real samples better than from rules
- `preview.css` — blog styles → used by stage 08 to render on-brand previews

Until these exist, every stage degrades gracefully (noted in its output) and produces neutral, high-quality output.
