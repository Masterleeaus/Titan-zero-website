import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const sourcePages = readdirSync(join(ROOT, 'pages')).filter((f) => f.endsWith('.html'));
const allPages = [...sourcePages.map((f) => 'pages/' + f), 'index.html', '404.html'];
const breadcrumb = (html) => (/<nav class="breadcrumbs[^"]*"[^>]*>[\s\S]*?<\/nav>/.exec(html) || [''])[0];
const nav = (html) => (/<nav class="site-navigation"[^>]*>[\s\S]*?<\/nav>/.exec(html) || [''])[0];

test('every public page links to Front Desk and the single Supercharged application', () => {
  for (const p of allPages) {
    const html = read(p);
    assert.match(html, /href="\/frontdesk\//, p + ' links Front Desk');
    assert.match(nav(html), /href="https:\/\/titanzero\.pro"/, p + ' links Supercharged entry');
  }
});

test('header navigation contains no separate At.Work app destinations', () => {
  for (const p of allPages) {
    const header = nav(read(p));
    assert.doesNotMatch(header, /SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work|SyncedAt\.Work|SoloAt\.Work|superchargedat\.work/i, p);
    assert.doesNotMatch(header, /href="\/apps\//, p);
  }
});

test('former app URLs are capability pages under Supercharged, not separate products', () => {
  for (const f of ['app-desk.html', 'app-build.html', 'app-field.html', 'app-skilled.html', 'app-synced.html', 'app-solo.html']) {
    const html = read('pages/' + f);
    assert.match(breadcrumb(html), /href="\/platform\/">Supercharged<\/a>/, f + ' breadcrumb parent');
    assert.match(html, /SUPERCHARGED MODULE|SUPERCHARGED WORKSPACE|THE ONLY TITAN ZERO BUSINESS APPLICATION/i);
    assert.match(html, /href="https:\/\/titanzero\.pro"/);
  }
});

test('legacy Front Desk AI upgrade URLs are non-indexable aliases', () => {
  for (const route of ['frontdeskai', 'frontdeskagent', 'frontdeskpro']) {
    const html = read(route + '/index.html');
    assert.match(html, /content="noindex,follow"/);
    assert.match(html, /rel="canonical" href="https:\/\/titanzero\.io\/workforce\//);
    assert.doesNotMatch(html, /A\$29|A\$99|superchargedat\.work/i);
  }
  const sitemap = read('sitemap.xml');
  for (const route of ['frontdeskai', 'frontdeskagent', 'frontdeskpro']) assert.doesNotMatch(sitemap, new RegExp('https://titanzero\\.io/' + route + '/'));
});

test('the Front Desk hub remains in the public sitemap', () => {
  assert.match(read('sitemap.xml'), /<loc>https:\/\/titanzero\.io\/frontdesk\/<\/loc>/);
});
