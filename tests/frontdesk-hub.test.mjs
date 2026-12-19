import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const hub = read('pages/frontdesk.html');
const catalogue = JSON.parse(read('assets/upgrade-catalogue.json'));

test('Front Desk is one free WordPress plugin with independent local booking', () => {
  assert.equal((hub.match(/<h1\b/gi) || []).length, 1);
  assert.match(hub, /Free local booking capability works independently/i);
  assert.match(hub, /No licence key is required/i);
  assert.match(hub, /href="https:\/\/titanzero\.pro"/);
});

test('connected Front Desk mode belongs to the Supercharged company workspace', () => {
  assert.match(hub, /signed, tenant-bound integration/i);
  assert.match(hub, /permissions, consent and entitlements/i);
  assert.doesNotMatch(hub, /superchargedat\.work/i);
});

test('catalogue contains no separate AI or business-app upgrades', () => {
  assert.deepEqual(catalogue.upgrades, []);
  assert.equal(catalogue.plugin.name, 'Scheduling & Enquiries Manager');
  assert.equal(catalogue.plugin.price, 'Free');
  assert.match(catalogue.source, /one native platform/);
  assert.equal(catalogue.commercial_catalogue.default_ai_funding, 'managed');
  assert.equal(catalogue.commercial_catalogue.plans.assistant.managed.monthly_ai_allowance, null);
  assert.equal(catalogue.commercial_catalogue.plans.agent_team.managed.monthly_ai_allowance, null);
});

test('hub does not advertise separate AI prices, app upgrades or a Pro plugin', () => {
  assert.doesNotMatch(hub, /A\$\d+ per month/i);
  assert.doesNotMatch(hub, /Explore upgrades|Front Desk Pro|AI Agent Team upgrade/i);
  assert.doesNotMatch(hub, /SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work|SyncedAt\.Work|SoloAt\.Work/);
});
