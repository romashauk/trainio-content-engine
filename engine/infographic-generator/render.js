#!/usr/bin/env node
'use strict';
/**
 * Trainio infographic renderer — HTML/CSS template -> PNG (Playwright).
 *
 *   node render.js templates/x.html out.png [scale]        (legacy positional form)
 *   node render.js templates/x.html --out out.png --scale 3
 *   node render.js --all --out ./viz
 *   node render.js templates/x.html --data data.json --out out.png
 *
 * Screenshots the #chart element only. Design canvas is 800px wide and must
 * stay <= 440px tall (wide, never tall/square) — the renderer measures and
 * warns. Dependency-free apart from playwright (resolved via NODE_PATH).
 */

const fs = require('fs');
const path = require('path');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (err) {
  fail(
    'cannot load playwright.\n' +
      '  Run from the infographic-generator directory with:\n' +
      '    NODE_PATH="../cover-generator/node_modules" node render.js <template> <out.png>\n' +
      '  (original error: ' + err.message + ')'
  );
}

const SCRIPT_DIR = __dirname;
const DEFAULTS = {
  width: 800,
  scale: 3,
  selector: '#chart',
  maxHeight: 440,
  baseViewportHeight: 450, // matches the historical viewport; grown automatically when content is taller
  timeout: 20000,
  settleMs: 200,
};

// ---------------------------------------------------------------- cli parsing

const USAGE = `Trainio infographic renderer

Usage
  node render.js <template.html> [out.png] [scale]     legacy positional form (still supported)
  node render.js <template.html> [flags]
  node render.js --all [flags]

Flags
  --out <path>        output .png (single render) or output directory (--all).
                      Default single: <template-name>.png in the cwd.
                      Default --all:  ./out
  --width <px>        design canvas width, default ${DEFAULTS.width}
  --scale <n>         device pixel ratio, default ${DEFAULTS.scale} (800x440 @3x = 2400x1320)
  --data <file.json>  parsed and exposed to the page as window.__DATA__ before load
  --all               render every templates/*.html not prefixed with "_"
  --templates <dir>   template dir for --all, default <script dir>/templates
  --selector <sel>    screenshot target, default ${DEFAULTS.selector}
  --max-height <px>   design-height warning threshold, default ${DEFAULTS.maxHeight}
  --timeout <ms>      page load timeout, default ${DEFAULTS.timeout}
  --strict            treat height/asset warnings as failures (exit 1)
  --quiet             only print warnings and errors
  --help              this text

Prints "saved <path> (<w>x<h> @<scale>x)" per render, where w/h are design pixels.
`;

function fail(msg, code) {
  process.stderr.write('ERROR: ' + msg + '\n');
  process.exit(code === undefined ? 1 : code);
}

function parseArgs(argv) {
  const flags = {};
  const positional = [];
  const VALUE_FLAGS = new Set([
    'out', 'width', 'scale', 'data', 'templates', 'selector', 'max-height', 'timeout',
  ]);
  const BOOL_FLAGS = new Set(['all', 'quiet', 'strict', 'help']);

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h') {
      flags.help = true;
      continue;
    }
    if (!arg.startsWith('--')) {
      positional.push(arg);
      continue;
    }
    let name = arg.slice(2);
    let value = null;
    const eq = name.indexOf('=');
    if (eq !== -1) {
      value = name.slice(eq + 1);
      name = name.slice(0, eq);
    }
    if (BOOL_FLAGS.has(name) && value === null) {
      flags[name] = true;
      continue;
    }
    if (!VALUE_FLAGS.has(name) && !BOOL_FLAGS.has(name)) {
      fail('unknown flag "--' + name + '".\n\n' + USAGE);
    }
    if (value === null) {
      value = argv[++i];
      if (value === undefined) fail('flag --' + name + ' needs a value.\n\n' + USAGE);
    }
    flags[name] = value;
  }
  return { flags, positional };
}

function num(value, name, fallbackValue) {
  if (value === undefined || value === null || value === '') return fallbackValue;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) fail(name + ' must be a positive number (got "' + value + '").');
  return n;
}

function listTemplates(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
    .sort();
}

function pngSize(file) {
  // IHDR: width at byte 16, height at byte 20 — no image dependency needed.
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(24);
  fs.readSync(fd, buf, 0, 24, 0);
  fs.closeSync(fd);
  if (buf.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// ------------------------------------------------------------------- rendering

const IN_PAGE_AUDIT = () => {
  const faces = Array.from(document.fonts).map((f) => ({
    family: String(f.family).replace(/["']/g, '').trim(),
    weight: f.weight,
    status: f.status,
  }));
  const usedFamilies = new Set();
  document.querySelectorAll('*').forEach((el) => {
    const fam = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
    if (fam) usedFamilies.add(fam);
  });
  return { faces, usedFamilies: Array.from(usedFamilies) };
};

async function renderOne(browser, job) {
  const {
    input, out, width, scale, data, selector, maxHeight, timeout, quiet, strict,
  } = job;

  const context = await browser.newContext({
    viewport: { width, height: DEFAULTS.baseViewportHeight },
    deviceScaleFactor: scale,
  });
  const page = await context.newPage();

  const failedRequests = [];
  const pageErrors = [];
  page.on('requestfailed', (req) => {
    failedRequests.push({ url: req.url(), reason: (req.failure() || {}).errorText || 'unknown' });
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const warnings = [];
  try {
    if (data !== undefined) {
      await page.addInitScript((payload) => {
        window.__DATA__ = payload;
      }, data);
    }

    const fileUrl = 'file://' + path.resolve(input);
    try {
      await page.goto(fileUrl, { waitUntil: 'networkidle', timeout });
    } catch (err) {
      throw new Error('failed to load ' + input + ' (' + err.message.split('\n')[0] + ')');
    }

    if (pageErrors.length) {
      throw new Error(
        'template threw a JavaScript error while rendering ' + input + ':\n  ' + pageErrors.join('\n  ')
      );
    }

    // fonts, then images, then let inline SVG / layout settle
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(() =>
      Promise.all(
        Array.from(document.images).map((img) =>
          img.complete ? Promise.resolve() : img.decode().catch(() => {})
        )
      ).then(() => true)
    );
    await page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
    );
    await page.waitForTimeout(DEFAULTS.settleMs);

    // --- font health ---------------------------------------------------------
    const fontFileFailures = failedRequests.filter((r) => /\.(ttf|otf|woff2?|eot)(\?|$)/i.test(r.url));
    if (fontFileFailures.length) {
      throw new Error(
        'font failed to load for ' + input + ':\n' +
          fontFileFailures.map((r) => '  ' + r.url + ' (' + r.reason + ')').join('\n') +
          '\n  Check the @font-face paths in templates/_brand.css — they are relative to the template file.'
      );
    }
    const audit = await page.evaluate(IN_PAGE_AUDIT);
    const errored = audit.faces.filter((f) => f.status === 'error');
    if (errored.length) {
      throw new Error(
        'font failed to load for ' + input + ': ' +
          errored.map((f) => f.family + ' ' + f.weight).join(', ') +
          '\n  The @font-face src could not be decoded. Check templates/_brand.css.'
      );
    }
    const declaredFamilies = new Set(audit.faces.map((f) => f.family));
    for (const fam of audit.usedFamilies) {
      if (!declaredFamilies.has(fam)) continue; // system font, nothing to load
      const loaded = audit.faces.some((f) => f.family === fam && f.status === 'loaded');
      if (!loaded) {
        throw new Error(
          'font "' + fam + '" is used by ' + input + ' but no @font-face for it ever loaded — ' +
            'the image would render in a fallback face. Check the font paths in templates/_brand.css.'
        );
      }
    }
    const otherFailures = failedRequests.filter((r) => !fontFileFailures.includes(r));
    for (const r of otherFailures) {
      warnings.push('asset failed to load: ' + r.url + ' (' + r.reason + ')');
    }

    // --- target element ------------------------------------------------------
    let el = await page.$(selector);
    if (!el) {
      const ids = await page.evaluate(() =>
        Array.from(document.querySelectorAll('[id]')).map((n) => '#' + n.id).slice(0, 20)
      );
      throw new Error(
        'no element matches "' + selector + '" in ' + input + '.\n' +
          '  The screenshot target must exist (normally <div id="chart">…</div>).\n' +
          '  Elements with an id found: ' + (ids.length ? ids.join(', ') : 'none')
      );
    }

    // --- auto-size the viewport so nothing is clipped -------------------------
    let box = await el.boundingBox();
    if (!box || box.width === 0 || box.height === 0) {
      throw new Error(
        'element "' + selector + '" in ' + input + ' has zero size — it is empty or hidden (display:none?).'
      );
    }
    const needed = Math.ceil(box.y + box.height + 24);
    if (needed > DEFAULTS.baseViewportHeight) {
      await page.setViewportSize({ width, height: Math.min(needed, 8000) });
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
      );
      el = await page.$(selector);
      box = await el.boundingBox();
    }

    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    await el.screenshot({ path: out, type: 'png' });

    const png = pngSize(out);
    const designW = png ? Math.round(png.width / scale) : Math.round(box.width);
    const designH = png ? Math.round(png.height / scale) : Math.round(box.height);

    if (designW !== width) {
      warnings.push(
        'rendered width is ' + designW + 'px, expected ' + width + 'px — ' +
          'the #chart CSS width should match --width.'
      );
    }
    if (designH > maxHeight) {
      warnings.push(
        designH + 'px tall at design size (limit ' + maxHeight + 'px). ' +
          'The format must stay wide — cut rows or spread content horizontally.'
      );
    }

    if (!quiet) {
      process.stdout.write(
        'saved ' + path.resolve(out) + ' (' + designW + 'x' + designH + ' @' + scale + 'x)' +
          (png ? '  png ' + png.width + 'x' + png.height : '') + '\n'
      );
    }
    for (const w of warnings) process.stdout.write('WARNING: ' + path.basename(input) + ': ' + w + '\n');

    return { ok: true, out: path.resolve(out), designW, designH, warnings: warnings.length, strictFail: strict && warnings.length > 0 };
  } finally {
    await context.close();
  }
}

// ----------------------------------------------------------------------- main

(async () => {
  const { flags, positional } = parseArgs(process.argv.slice(2));

  if (flags.help || (!positional.length && !flags.all)) {
    process.stdout.write(USAGE);
    process.exit(flags.help ? 0 : 1);
  }

  const quiet = !!flags.quiet;
  const strict = !!flags.strict;
  const width = num(flags.width, '--width', DEFAULTS.width);
  // legacy: `node render.js in.html out.png 2` — 3rd positional is the scale
  const scale = num(flags.scale !== undefined ? flags.scale : positional[2], '--scale', DEFAULTS.scale);
  const selector = flags.selector || DEFAULTS.selector;
  const maxHeight = num(flags['max-height'], '--max-height', DEFAULTS.maxHeight);
  const timeout = num(flags.timeout, '--timeout', DEFAULTS.timeout);

  let data;
  if (flags.data) {
    const dataPath = path.resolve(flags.data);
    if (!fs.existsSync(dataPath)) fail('--data file not found: ' + dataPath);
    let raw;
    try {
      raw = fs.readFileSync(dataPath, 'utf8');
    } catch (err) {
      fail('could not read --data file ' + dataPath + ': ' + err.message);
    }
    try {
      data = JSON.parse(raw);
    } catch (err) {
      fail('--data file is not valid JSON (' + dataPath + '): ' + err.message);
    }
  }

  // build the job list
  const jobs = [];
  if (flags.all) {
    if (positional.length) {
      fail(
        '--all takes no positional arguments (got "' + positional[0] + '").\n' +
          '  Use --templates <dir> to pick the input directory and --out <dir> for the output directory.'
      );
    }
    const tplDir = path.resolve(flags.templates || path.join(SCRIPT_DIR, 'templates'));
    if (!fs.existsSync(tplDir)) fail('template directory not found: ' + tplDir);
    const files = listTemplates(tplDir);
    if (!files.length) fail('no renderable templates in ' + tplDir + ' (looking for *.html not prefixed with "_").');
    const outDir = path.resolve(flags.out || path.join(SCRIPT_DIR, 'out'));
    if (fs.existsSync(outDir) && !fs.statSync(outDir).isDirectory()) {
      fail('--all needs a directory for --out, but ' + outDir + ' is a file.');
    }
    for (const f of files) {
      jobs.push({
        input: path.join(tplDir, f),
        out: path.join(outDir, f.replace(/\.html$/, '.png')),
      });
    }
  } else {
    const input = path.resolve(positional[0]);
    if (!fs.existsSync(input)) {
      const tplDir = path.join(SCRIPT_DIR, 'templates');
      const available = listTemplates(tplDir);
      fail(
        'template not found: ' + input + '\n' +
          (available.length
            ? '  Available templates in ' + tplDir + ':\n    ' + available.join('\n    ')
            : '  No templates found in ' + tplDir)
      );
    }
    if (!fs.statSync(input).isFile()) fail('not a file: ' + input + ' (use --all to render a directory).');
    const out = path.resolve(
      flags.out || positional[1] || path.basename(input).replace(/\.html$/, '') + '.png'
    );
    if (fs.existsSync(out) && fs.statSync(out).isDirectory()) {
      fail('output path is a directory: ' + out);
    }
    jobs.push({ input, out });
  }

  const browser = await chromium.launch({ headless: true });
  const results = [];
  let hardFailures = 0;
  try {
    for (const job of jobs) {
      try {
        results.push(
          await renderOne(browser, {
            ...job, width, scale, data, selector, maxHeight, timeout, quiet, strict,
          })
        );
      } catch (err) {
        hardFailures++;
        process.stderr.write('ERROR: ' + err.message + '\n');
        if (!flags.all) break;
      }
    }
  } finally {
    await browser.close();
  }

  const warned = results.filter((r) => r.warnings > 0).length;
  if (flags.all && !quiet) {
    process.stdout.write(
      'rendered ' + results.length + '/' + jobs.length + ' template(s)' +
        (warned ? ', ' + warned + ' with warnings' : '') +
        (hardFailures ? ', ' + hardFailures + ' failed' : '') + '\n'
    );
  }

  if (hardFailures) process.exit(1);
  if (strict && warned) {
    process.stderr.write('ERROR: --strict: ' + warned + ' render(s) produced warnings.\n');
    process.exit(1);
  }
})().catch((err) => {
  process.stderr.write('ERROR: ' + (err && err.stack ? err.stack : err) + '\n');
  process.exit(1);
});
