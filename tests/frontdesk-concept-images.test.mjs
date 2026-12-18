// Legacy Front Desk AI upgrade pages are now non-indexable aliases. Their old concept imagery is retained only as historical assets.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('retired AI upgrade aliases do not present old concept screens as current products', () => {
  for (const p of ['pages/frontdeskai.html', 'pages/frontdeskagent.html', 'pages/frontdeskpro.html']) {
    const html = read(p);
    assert.match(html, /content="noindex,follow"/);
    assert.doesNotMatch(html, /concept-figure|frontdesk-(pro|ai|agent)-concept/);
  }
});

test('concept caption text meets WCAG AA contrast on its background', () => {
  const css = read('assets/styles.css');
  const rule = /\.concept-figure figcaption\{[^}]*color:(#[0-9a-f]{6});[^}]*background:(#[0-9a-f]{6})/i.exec(css);
  assert.ok(rule, 'caption colour rule present');
  assert.ok(contrast(rule[1], rule[2]) >= 4.5, `contrast ${contrast(rule[1], rule[2]).toFixed(2)} >= 4.5`);
});

test('historical AI concept assets are not included in the public sitemap or linked as app pages', () => {
  const sitemap = read('sitemap.xml');
  assert.doesNotMatch(sitemap, /frontdeskai|frontdeskagent/);
  for (const p of ['pages/frontdesk.html', 'pages/frontdesk-docs.html']) {
    assert.doesNotMatch(read(p), /frontdesk-ai-concept|frontdesk-agent-concept/);
  }
});

test('all non-legacy Front Desk assets are referenced by a current page', () => {
  const files = readdirSync(join(ROOT, 'assets')).filter((f) => /^frontdesk-.*\.webp$/.test(f) && !/^frontdesk-(ai|agent)-concept/.test(f));
  const pages = readdirSync(join(ROOT, 'pages')).filter((f) => f.endsWith('.html')).map((f) => read('pages/' + f)).join('\n');
  for (const f of files) assert.ok(pages.includes('/assets/' + f), `${f} is not referenced by any page`);
});
