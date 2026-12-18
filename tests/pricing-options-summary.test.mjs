import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'pages/pricing.html'), 'utf8');

test('pricing describes one Supercharged platform and one subscription boundary', () => {
  assert.match(html, /One platform\. One subscription structure\./);
  assert.match(html, /Titan Zero is the single native business application/);
  assert.match(html, /href="https:\/\/titanzero\.pro"/);
  assert.doesNotMatch(html, /Titan Zero Core|paid app plans|SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work/);
});

test('Front Desk is described as an optional WordPress plugin with independent Free booking', () => {
  const section = html.slice(html.indexOf('id="front-desk-offers"'));
  assert.match(section, /Front Desk WordPress plugin/);
  assert.match(section, /Free local booking works independently/);
  assert.match(section, /Titan Zero account/);
});

test('approved pricing targets match catalogue; checkout stays inactive', () => {
  const catalogue = JSON.parse(readFileSync(join(ROOT, 'assets/upgrade-catalogue.json'), 'utf8')).commercial_catalogue;
  for (const plan of Object.values(catalogue.plans)) {
    for (const mode of Object.values(plan)) assert.ok(html.includes('A$' + mode.monthly));
    assert.ok(html.includes('A$' + plan.managed.monthly_ai_allowance));
  }
  assert.match(html, /not currently purchasable offers/);
  assert.match(html, /Paid subscriptions are not yet available to purchase/);
  assert.doesNotMatch(html, /href="[^"]*checkout/i);
});
