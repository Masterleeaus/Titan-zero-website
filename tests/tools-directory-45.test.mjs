// Tests for the public tool directory: card consistency, optional product links, and canonical coverage.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), 'utf8');
const page = read('pages/tools.html');
const siteData = JSON.parse(read('assets/site-data.js').slice('window.TITAN_SITE_CONTENT='.length).replace(/;\s*$/, ''));
const calcs = siteData.calculators;
const slugs = calcs.map((c) => c.slug);
const cardFor = (slug) => {
  const m = page.match(new RegExp('<article class="hub-tool-card tool-entry" id="tool-' + slug + '"[\\s\\S]*?</article>'));
  return m ? m[0] : null;
};

test('the public calculator catalogue has 18 independent Titan Zero calculators with matching cards', () => {
  assert.equal(calcs.length, 18);
  assert.equal(new Set(slugs).size, 18);
  assert.ok(!slugs.includes('titan-zero-upgrade-planner'), 'retired multi-app upgrade planner is not a calculator');
  for (const slug of slugs) {
    assert.ok(cardFor(slug), 'no directory card for ' + slug);
    assert.ok(existsSync(new URL('tools/' + slug + '/index.html', root)), 'no published copy for ' + slug);
  }
});

test('every related tool is another calculator in the directory (two each, no self links)', () => {
  for (const calc of calcs) {
    assert.equal(calc.related.length, 2, calc.slug);
    assert.ok(!calc.related.includes(calc.slug), calc.slug + ' links to itself');
    for (const target of calc.related) assert.ok(slugs.includes(target), calc.slug + ' -> unknown ' + target);
  }
});

test('each calculator card links to exactly the related tools listed in site data', () => {
  for (const calc of calcs) {
    const card = cardFor(calc.slug);
    const next = card?.match(/<p class="tool-next">([\\s\\S]*?)<\\/p>/);
    assert.ok(next, 'no next-step line on ' + calc.slug);
    const shown = [...next[1].matchAll(/href="\\/tools\\/([\\w-]+)\\/"/g)].map((m) => m[1]);
    assert.deepEqual(shown, calc.related, calc.slug);
  }
});

test('product links are the independent plugin and one native application', () => {
  const block = page.match(/<section class="tool-upgrades">([\\s\\S]*?)<\\/section>/);
  assert.ok(block, 'product link block missing');
  assert.match(block[1], /href="\\/frontdesk\\/"/);
  assert.match(block[1], /href="https:\\/\\/titanzero\\.pro"/);
  assert.doesNotMatch(block[1], /\\/apps\\/|A\\$\\d+ per month|Front Desk Pro|Supercharged/);
  assert.ok(existsSync(new URL('../frontdesk/index.html', import.meta.url)));
});

test('public calculator directory makes no unverified plan price claims', () => {
  assert.doesNotMatch(page, /A\\$\\d+ per month/);
  assert.doesNotMatch(page, /separate app upgrade|seven SaaS upgrade/i);
});

test('copy avoids pressure and urgency wording', () => {
  const pressure = /limited time|act now|hurry|last chance|only \\d+ left|countdown|don.t miss|urgent|today only|expires|lose out|fear of missing/i;
  const copy = page.replace(/<script[\\s\\S]*?<\\/script>/g, '');
  assert.doesNotMatch(copy, pressure);
});

test('category navigation points at real section ids, and every section has a tool', () => {
  const nav = [...page.matchAll(/<nav class="tool-category-nav"[\\s\\S]*?<\\/nav>/g)][0]?.[0] || '';
  for (const [, id] of nav.matchAll(/href="#([\\w-]+)"/g)) {
    assert.ok(page.includes('id="' + id + '"'), 'anchor target missing: ' + id);
    const section = page.match(new RegExp('<section class="tool-directory-section"[^>]*aria-labelledby="' + id + '"[\\s\\S]*?</section>'));
    assert.ok(section && /data-tool /.test(section[0]), 'empty section for ' + id);
  }
});

test('the search field has a visible label and the form is a search landmark', () => {
  assert.match(page, /<label for="tool-search-input">Search tools by keyword<\\/label>/);
  assert.match(page, /<input id="tool-search-input" type="search"/);
  assert.match(page, /<form class="tool-search" role="search"/);
});

test('each public calculator has self-canonical metadata and sitemap coverage', () => {
  const sitemap = read('sitemap.xml');
  for (const slug of slugs) {
    const html = read('tools/' + slug + '/index.html');
    assert.match(html, new RegExp('<link rel="canonical" href="https://titanzero\\.io/tools/' + slug + '/">'), slug);
    assert.ok(sitemap.includes('<loc>https://titanzero.io/tools/' + slug + '/</loc>'), 'sitemap misses ' + slug);
  }
});
