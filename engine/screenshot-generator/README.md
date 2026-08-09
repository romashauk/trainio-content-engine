# Screenshot Generator (competitor shots → Trainio-framed WebP)

Produces the per-competitor images for **BOFU listicles / comparisons** ("best healthcare training software," "X alternatives") — one per competitor. The website screenshot is composited into a clean **Trainio-branded card** (soft green shadow, brand-green dotted corner accents, green-tinted border, near-white surface), exported **1600×800 WebP**. The frame is **baked into the asset**, not CSS. Ported from the EducateMe engine and restyled to Trainio brand (`frame.py` header lists the tokens).

## Two steps: capture → frame

**1. Capture a raw screenshot (`shot.js`, Playwright — brand-agnostic):**
```bash
node shot.js url=https://www.relias.com out=/tmp/relias_raw.png w=1600 h=1300 scale=2 wait=4000
```
Handles cookie/consent dismissal; capture wide (≈1600) and tall (≥1300) so nav+hero+below-fold show. Reuse the Playwright install in `engine/cover-generator/` (or `npm i playwright && npx playwright install chromium` here). Run with the sandbox disabled if the target host is blocked.

**2. Frame it → Trainio WebP (`frame.py`, needs Pillow):**
```bash
python3 frame.py in=/tmp/relias_raw.png out=articles/<slug>/assets/relias.webp
```
Pillow: `python3 -m venv venv && venv/bin/pip install Pillow`. Default `style=card` (no browser chrome, Trainio card); `style=browser` adds macOS traffic-light chrome.

## Engine integration (stage 03 + publish)
- **Stage 03 (outline):** each competitor entry gets `[SCREENSHOT: <Competitor name> | <official URL>]` under its heading; stage 05 keeps it verbatim.
- **Publish:** for each `[SCREENSHOT]` → capture → frame → **upload the WebP to Sanity** (`client.assets.upload('image', buffer)` in the `engine/cover-generator/` publish script) → set it as the inline `image` block's asset (alt: "<Competitor> homepage"). Same upload path as covers/thumbnails.

## Honesty (BOFU)
Screenshots are editorial proof, not endorsement. One per competitor, current homepage/product page (verify it's not a rebrand/EOL at stage 06). See the ClickUp anti-patterns in `engine/templates/listicle.md`.
