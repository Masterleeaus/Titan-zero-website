import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const catalogue = JSON.parse(read('assets/upgrade-catalogue.json'));

test('separate upgrade selector is retired from Front Desk', () => {
  assert.deepEqual(catalogue.upgrades, []);
  assert.doesNotMatch(read('pages/frontdesk.html'), /upgrade-selector\.js/);
  assert.doesNotMatch(read('pages/frontdesk-docs.html'), /upgrade-selector\.js/);
});

test('legacy upgrade planner is a non-indexable alias, not a separate pricing tool', () => {
  const page = read('tools/titan-zero-upgrade-planner/index.html');
  assert.match(page, /content="noindex,follow"/);
  assert.match(page, /canonical" href="https:\/\/titanzero\.io\/pricing\//);
  assert.match(page, /Supercharged is the only business application/);
  assert.doesNotMatch(page, /A\$29|A\$99|SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work/);
  assert.doesNotMatch(read('tools/index.html'), /titan-zero-upgrade-planner/);
});

test('the tools directory no longer presents optional app upgrades', () => {
  const page = read('pages/tools.html');
  assert.doesNotMatch(page, /six optional upgrades|upgrade cost planner|choose from the six/i);
  assert.match(page, /one platform when you.re ready/i);
});
