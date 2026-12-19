import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const plain = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('Supercharged is the only Titan Zero business application', () => {
  for (const p of ['index.html', 'pages/platform.html', 'pages/pricing.html']) {
    const t = plain(read(p));
    assert.match(t, /Supercharged is the only Titan Zero business application|Supercharged is the single Titan Zero business application|Titan Zero is the single native business application/i, p);
    assert.doesNotMatch(t, /Titan Zero Core|six At\.Work apps|paid app plans/i, p);
  }
});

test('Front Desk Free local booking is independent and requires no licence key', () => {
  const t = plain(read('pages/frontdesk.html'));
  assert.match(t, /Free local booking capability works independently/i);
  assert.match(t, /No licence key is required/i);
  assert.match(t, /optional connection|optional connected/i);
  assert.match(t, /titanzero\.pro/i);
});

test('the public copy does not market separate AI subscriptions or business apps', () => {
  const pages = readdirSync(join(ROOT, 'pages')).filter((f) => f.endsWith('.html'));
  for (const f of pages) {
    const t = plain(read('pages/' + f));
    assert.doesNotMatch(t, /A\$29 per month|separate AI subscription/i, f);
    if (f !== 'pricing.html') assert.doesNotMatch(t, /A\$99 per month/i, f);
    assert.doesNotMatch(t, /superchargedat\.work/i, f);
  }
});
