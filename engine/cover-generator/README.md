# Trainio Cover Generator (HTML/CSS/Canvas → PNG)

Generates branded blog cover art **programmatically** instead of with AI image
generation. Same mechanism as the infographics pipeline (Playwright renders an
HTML page to PNG) — but deterministic, on-brand, free, and unique per article.

Replaces `nanobanana` for covers/thumbnails. AI photos looked too static and
drifted off-brand; this produces clean generative art in the exact Trainio
greens, seeded by the article slug so every post gets a distinct cover.

## Output formats (both required by the Sanity `post` schema)
- **cover** — `1600 × 800` (2:1) → `post.cover` (hero, OG, JSON-LD)
- **thumbnail** — `500 × 500` (1:1) → `post.thumbnail` (cards). Rendered with
  `chrome=off` so it's pure art (no wordmark/eyebrow at small size).

Both are produced from the **same template** at different viewport sizes — the
generative composition is aspect-ratio-aware, so no distortion.

## Usage
```bash
npm install                     # installs playwright (see browser setup below)
node render-cover.js w=1600 h=800 theme=dark variant=flow \
  seed=how-to-deal-with-angry-patients eyebrow="De-escalation" \
  out=samples/angry-patients_cover.png
node render-cover.js w=500 h=500 chrome=off theme=dark variant=flow \
  seed=how-to-deal-with-angry-patients out=samples/angry-patients_thumb.png
```

### Parameters
| Param | Values | Notes |
|---|---|---|
| `w`, `h` | px | `1600×800` cover, `500×500` thumbnail |
| `seed` | string | **use the article slug** → deterministic, unique per article |
| `theme` | `dark` \| `light` | dark = deep-green canvas; light = mint/white |
| `variant` | `flow` \| `orbits` \| `network` \| `auto` | `auto` picks one from the seed |
| `eyebrow` | string | small uppercase pill (e.g. the category). Omit for none |
| `wordmark` | string | default `Trainio` (bottom-left) |
| `chrome` | `on` \| `off` | `off` = no text overlay (use for thumbnails) |
| `out` | path | output PNG path |

### Motifs
- **flow** — flowing contour streamlines (calm, editorial)
- **orbits** — concentric rings on a tick baseline with a glowing focal node
- **network** — clustered node constellation with connecting links

## Browser setup
Playwright needs a Chromium binary. Recent Playwright downloads from
`cdn.playwright.dev` (the older `azureedge.net` host is often blocked):
```bash
npm i playwright@latest
npx playwright install chromium-headless-shell
```

### Restricted sandbox without root (this environment)
The headless shell needed one system lib (`libXdamage.so.1`) that we can't
`apt-get` without root. It's never actually called in headless mode, so a no-op
stub satisfies the linker (`stublibs/xdamage_stub.c`):
```bash
gcc -shared -fPIC -o stublibs/libXdamage.so.1 stublibs/xdamage_stub.c
export LD_LIBRARY_PATH="$PWD/stublibs:$LD_LIBRARY_PATH"
```
In a normally-provisioned environment (e.g. the skill runtime that already has
browsers + deps) this stub isn't needed.

## Engine integration
Used by the image step of the publish pipeline (plan Phase 4–5): for each
article, render `cover` + `thumbnail` from the slug, save to
`articles/<slug>/assets/`, then upload both to Sanity and set `post.cover` /
`post.thumbnail` (with alt text from `07-seo.md`). In-article **infographics**
stay with `blog-chart-creator`; **interactive widgets** use the `htmlEmbed`
block. AI image generation is no longer used for covers.
