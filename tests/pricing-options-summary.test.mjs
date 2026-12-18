import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'pages/pricing.html'), 'utf8');

test('pricing describes one Supercharged platform and one subscription boundary', () => {
  assert.match(html, /One platform\. One subscription structure\./);
  assert.match(html, /Supercharged is the only Titan Zero business application/);
  assert.match(html, /href="https:\/\/titanzero\.pro"/);
  assert.doesNotMatch(html, /Titan Zero Core|paid app plans|SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work/);
});

test('Front Desk is described as an optional WordPress plugin with independent Free booking', () => {
  const section = html.slice(html.indexOf('id="front-desk-offers"'));
  assert.match(section, /Front Desk WordPress plugin/);
  assert.match(section, /Free local booking works independently/);
  assert.match(section, /Supercharged account/);
});

test('no separate AI or app prices are published before approval', () => {
  assert.doesNotMatch(html, /A\$\d+ per month|AI Assistant.*A\$|AI Agent Team.*A\$/i);
  assert.match(html, /published here only after approval/);
});
