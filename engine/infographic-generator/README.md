# Infographic generator (Trainio)

Branded blog visuals: HTML/CSS template → PNG via Playwright. Read this file
before building any article image. **Follow the law below; don't invent a new
visual language per article.**

The visual system is ported from the EducateMe engine's marketer-approved
design system (2026-07-16, five rejected iterations before approval; rebuilt
2026-07-28) and retinted to Trainio — green `#056631` + Bricolage Grotesque.

Two stylesheets, always in this order:

```html
<link rel="stylesheet" href="_brand.css">   <!-- canvas, type, eyebrow, h1, chips, badge, foot -->
<link rel="stylesheet" href="_charts.css">  <!-- ring, bars, trend, pyramid, split, orbit, callout, .dark -->
```

`_charts.css` documents every primitive inline with a copy-paste snippet above
each block. It is the API reference; this file is the policy.

---

## The design law

- **One story per image.** A scanning reader gets complete value with zero
  decoding. One idea, told once, told well.
- **Every chip, label, bar and tier states a COMPLETE fact standalone.**
  "1 in 3 new hires: de-escalation is the hardest part" — never "1 in 3 /
  de-escalation". "0 expired / at survey time" — never "0 / Expired certs".
- **Wide, never tall.** Canvas exactly 800px wide, ≤ ~440px tall at design
  size. The renderer measures and warns.
- **All text ≥ 11px** at design size. Rendered at 3× so it stays crisp.
- **Bricolage Grotesque only. Green family only** (`--g600 --g500 --g300
  --tint --track`), plus `--dark` forest green for dark variants. One optional
  warm accent only if a second series is genuinely unavoidable.
- **Exactly ONE dark accent element per image** — one `.badge`, one `.pin`,
  one `.tier.s0`, or one dark callout. Not two.
- Soft borderless white blocks on `#fafafa`, tinted pills, dashed connectors
  with arrowheads. Words live in the article; the image shows structure.

### Banned, permanently

- Six mini-charts in a grid (gauges, sparklines, tiny bar charts side by side).
- Text-in-boxes card grids that carry no visual value.
- Ledger / table layouts (a `label | value | value` column grid reads as a
  table even when you draw it with divs).
- Tall or square formats.
- Clip-art, stock illustration, photos, emoji. Geometry, type and brand colour
  only.
- Trigger-question text lines ("Low? …", "Spike? …") as the payload of a cell.

### A single large hero chart IS approved

The ban above is about six cluttered mini-charts competing in one frame — never
about one well-made visualization. A confident ring, bar ranking, trend or
pyramid that fills the canvas is exactly right.

### The rule that keeps a chart honest

A chart makes a claim about magnitude, so the geometry must equal the number.

- A ring at `--pct:62` must paint 62% of the circumference. (Handled: the ring
  cap is `butt`, not `round` — a round cap on a 13-unit stroke silently adds
  ~5% of arc.)
- A bar's fill must be the literal share of whatever the axis label names. If
  you normalise so the top bar fills the track, the axis label must say
  **"ranked by frequency"**, not **"share of all escalations"** — those are
  different claims and only one of them is true of a full-width bar.
- Ring and bars in the same figure should share one denominator, or say plainly
  that they don't.
- Never plot a point you did not measure. If a trend line is directional,
  caveat it under the axis **and** don't draw intermediate dots that imply six
  observations when you have one.

### Sample content is placeholder, not a finding

Every archetype below ships with `SAMPLE DATA · SWAP BEFORE SHIPPING` in the
eyebrow and a "sample shape only" footer note. **Trainio has no call-recording
corpus of its own** — never leave a placeholder number in a shipped image, and
never present one as a Trainio finding. Swap every value for the article's own
sourced data, then rewrite the eyebrow and footer note.

### The footer note is a SOURCE LINE or it is empty

Roman's rule (2026-07-29): **no explanatory / hedging footers on images.**

- The image carries numbers → the note is the **source**, as short as possible
  ("Activated Insights 2025 Benchmarking Report, ~1,000 providers").
- The image carries no numbers (a qualitative contrast, a process, a framework)
  → **leave `.note` empty** and keep only the `● Trainio` brand mark. Nothing to
  source means nothing to caveat.
- Never write a disclaimer as the footer — "editorial framing", "not a measured
  distribution", "illustrative only", "sample shape". They read defensive, add
  zero reader value, and the honesty they were protecting comes from the image
  containing no fabricated numbers in the first place.

Honesty is enforced by what the image *shows*, not by a caption apologising for
it. If an image needs a disclaimer to be defensible, the image is wrong — fix
the image.

Trainio is a **practice layer, not an LMS** — keep LMS framing, LMS buyer
language and LMS comparisons out of these images entirely (that's EducateMe's
lane).

---

## Archetypes

Copy the closest file, swap the content, keep the classes. `--v`, `--pct`,
`--w` and the SVG path are the only numbers to touch.

| Template | Use for | Numbers to swap |
|---|---|---|
| `ring-hero.html` | ONE share-of-a-whole is the whole story. Big donut left, one bold sentence + 2–3 supporting facts right. Never two rings; never a ring as decoration. | `style="--pct:62"` on `.ring`, the `.ring-val` text, the `.ring-cap` |
| `bar-ranking.html` | Competing items ordered by size: scenario frequency, objections, complaint drivers, channel mix. Top row emphasised, right-hand "so what" column turns each number into a decision. | `style="--v:33"` per `.bar-row` (fill %), `.bar-val` text; `.hero` on the top row, `.soft` on tail rows |
| `trend-dark.html` | One number moving over time where direction is the point. Deep-green hero that stands out in a light article body. Needs 4+ periods, one measured endpoint, no second series. | the `.curve` / `.area` SVG path `d`, `--t` on each `.tick`, `--tx` on each x-label, the callout text |
| `pyramid-tiers.html` | Ranked hierarchy of 3–5 levels, widest/most common at the base, rarest at the apex. Each level needs a value + a complete standalone fact. | `style="--w:88"` per `.tier` (width %), `.tv` value, `.tl` label; `.s0` is the one dark tier |
| `split-compare.html` | Before/after shift in how one audience trains, thinks or behaves — two eras, two stances, two approaches. Each side is a short list of complete criteria, not a single number. | the two `.band-h` headings and their `.band-list` items; the `.pin` on the dividing rule |
| `orbit-cloud.html` | One headline fact surrounded by 5–6 peer items that qualify or extend it, with no implied rank or sequence. | `.core-v` / `.core-l` in the core, `style="--x:…;--y:…"` per `.opill`, `.e`/`.w` for grow direction |
| `flow.html` | Sequential process, 4 stage cards + dashed arrows (e.g. how a roleplay rep works). | stage headings and sub-lines |
| `timeline.html` | Phased plan (WEEK 1–4 pills + stage cards, e.g. a 30-day rollout). | phase pills and stage copy |
| `metrics-schema.html` | Concept explainer: chip row of benchmarks + one worked flow (SIGNAL → RULE → FIRST MOVE). | chip values and the worked example |

`_brand.css` and `_charts.css` are underscore-prefixed and skipped by `--all`.

### Choosing an archetype

| The story is… | Reach for |
|---|---|
| a proportion of a whole (62 of 100) | `ring-hero` |
| a ranked comparison of competing items | `bar-ranking` |
| change over time, direction is the point | `trend-dark` |
| a hierarchy / ladder, widest at the base | `pyramid-tiers` |
| before → after, two stances on one decision | `split-compare` |
| one centre with unranked satellite concepts | `orbit-cloud` |
| a process in sequence | `flow` |
| a phased plan with dates | `timeline` |
| a concept that needs explaining, not measuring | `metrics-schema` |

Satellites have different sizes? Use bars, not orbit. Satellites have an order?
Use flow, not orbit. Two rings? You have two stories — make two images.

> These are **in-article infographics** (800px). They are NOT the
> interactive-block fallback cards — those are 1000px-wide cards hand-built in
> `articles/<slug>/render/` and screenshotted by the publish script.

---

## Render

```
cd engine/infographic-generator
NODE_PATH="../cover-generator/node_modules" node render.js templates/<t>.html <abs-out>.png
```

Playwright resolves from `cover-generator/node_modules` via a **relative**
NODE_PATH — an absolute path would contain this repo's `SEO:GEO` folder colon,
which breaks NODE_PATH's `:`-delimited parsing. Keep it relative. Do not
`npm install`.

| Flag | Does |
|---|---|
| `--out <path>` | output PNG, or output **directory** with `--all`. Default single: `<template>.png` in cwd. Default `--all`: `./out` |
| `--width <px>` | design canvas width, default 800 |
| `--scale <n>` | device pixel ratio, default 3 (800×440 @3× = 2400×1320) |
| `--data <f.json>` | parsed and set as `window.__DATA__` **before** page load |
| `--all` | render every `templates/*.html` not prefixed with `_` |
| `--templates <dir>` | input dir for `--all` |
| `--selector <sel>` | screenshot target, default `#chart` |
| `--max-height <px>` | height-warning threshold, default 440 |
| `--timeout <ms>` | page load timeout, default 20000 |
| `--strict` | any warning (over-height, wrong width, missing asset) exits 1 |
| `--quiet` | warnings and errors only |
| `--help` | usage |

Legacy positional form still works: `node render.js in.html out.png 2`
(third positional = scale).

Each render prints:

```
saved /abs/path.png (800x415 @3x)  png 2400x1245
```

The **design** size is what the ≤440px rule is measured against. Anything
taller prints `WARNING: <t>.html: 441px tall at design size (limit 440px)`.

**Hard-fails** (exit 1, readable message) on: missing template, missing
`#chart`, `#chart` with zero size, a font that failed to load or decode, a font
used but never `@font-face`d, or a JS error thrown by the template. The font
checks exist because a fallback face renders a silently wrong image.

Bricolage Grotesque is **vendored** in `assets/fonts/` (Medium 500 / SemiBold
600 / Bold 700) rather than pulled from Google Fonts, so renders are
deterministic and work offline. If you add a weight, add the `@font-face` in
`_brand.css` too — an undeclared weight silently synthesises.

The viewport auto-grows if `#chart` is taller than 450px, so tall content is
measured and warned about rather than clipped.

### The `--data` contract

`--data f.json` sets `window.__DATA__` to the parsed JSON via an init script,
so it exists **before** the template's own scripts run. A template that wants
to be data-driven reads it defensively and falls back to its hardcoded content:

```js
const d = window.__DATA__ || {};
if (d.rows) { /* build rows */ }
```

Templates that ignore `__DATA__` render identically with or without the flag.
Batch mode passes the same payload to every template.

### Batch check

Before shipping any change to `_brand.css` or `_charts.css`:

```
NODE_PATH="../cover-generator/node_modules" node render.js --all --strict --quiet --out /tmp/viz-check
```

Exit 0 = every template renders, at 800px wide, under 440px tall, with real
fonts. Current state: **9/9 clean.**

---

## Shipping

- **Ship the PNG as-is.** Never convert to lossy WebP first — Sanity re-encodes
  at delivery and a WebP hop just adds a blur generation. (Competitor homepage
  screenshots are the exception — they stay 1600×800 WebP via
  `engine/screenshot-generator/`.)
- Reference the PNG from the article with an `[IMAGE: <file> | alt: …]` marker
  **alone on its own line** — the compiler only strips a marker at line start,
  so an inline marker renders as literal text on the live page.
- Alt text carries the image's facts in words — every number spelled out.

## Workflow

Draft → show the render in chat → **Roman approves (expect several
iterations)** → the publish script uploads it → promote on his word.
