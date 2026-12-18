import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const catalogue = JSON.parse(read('assets/upgrade-catalogue.json'));

function frontDeskFooter(html) {
  const m = /<div class="footer-col"><h2>Front Desk<\/h2>([\s\S]*?)<\/div>/.exec(html);
  return m ? m[1] : null;
}

function primaryNavLinks(html) {
  const start = html.indexOf('<nav class="site-navigation"');
  if (start < 0) return null;
  const end = html.indexOf('</nav>', start);
  return [...html.slice(start, end).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
}

test('every published page has the same Front Desk footer column', () => {
  const reference = frontDeskFooter(read('pages/frontdesk.html'));
  assert.ok(reference, 'hub footer column must exist');
  const files = ['index.html', '404.html', ...readdirSync(join(ROOT, 'pages')).filter((f) => f.endsWith('.html')).map((f) => {
    const name = f.slice(0, -5);
    const route = name === 'recommended-free-tools' ? 'tools/free-tools' : name.replace(/^app-/, 'apps/').replace(/^article-/, 'resources/').replace(/^industry-/, 'industries/').replace(/^tool-/, 'tools/');
    return route + '/index.html';
  })];
  for (const file of files) assert.equal(frontDeskFooter(read(file)), reference, file + ' Front Desk footer differs');
});

test('the product catalogue does not advertise separate connected business apps', () => {
  assert.deepEqual(catalogue.upgrades, [], 'all business capabilities belong inside Titan Zero');
  assert.equal(catalogue.plugin.name, 'Scheduling & Enquiries Manager');
  assert.equal(catalogue.plugin.price, 'Free');
});

test('the 404 page navigation matches the one-app Front Desk hub navigation', () => {
  const hub = primaryNavLinks(read('pages/frontdesk.html'));
  const notFound = primaryNavLinks(read('404.html'));
  assert.ok(hub && hub.includes('/frontdesk/') && hub.includes('https://titanzero.pro'));
  assert.deepEqual(notFound, hub);
});

test('legacy upgrade URLs are explicitly non-indexable aliases', () => {
  for (const route of ['frontdeskai', 'frontdeskagent', 'frontdeskpro']) {
    const html = read(route + '/index.html');
    assert.match(html, /content="noindex,follow"/);
  }
});
