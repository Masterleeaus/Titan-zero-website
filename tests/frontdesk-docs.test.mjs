import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const docs = readFileSync(join(ROOT, 'pages/frontdesk-docs.html'), 'utf8');
const text = docs.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ' ');

const TOPICS = ['install', 'compatibility', 'assistant', 'agent-team', 'privacy', 'billing', 'troubleshooting', 'status'];

test('every documentation topic has a section id and appears in the contents', () => {
  for (const topic of TOPICS) {
    assert.match(docs, new RegExp('id="' + topic + '"'), topic + ' section exists');
    assert.match(docs, new RegExp('href="#' + topic + '"'), topic + ' appears in contents');
  }
});

test('AI Assistant and Agent Teams are Supercharged capabilities, not Front Desk subscriptions', () => {
  assert.match(text, /AI Assistant is part of Supercharged/i);
  assert.match(text, /Agent Teams operate inside Supercharged/i);
  assert.doesNotMatch(text, /optional hosted service at A\$|per month, incl\. GST|separately priced Front Desk AI subscription/i);
});

test('docs do not advertise separate app upgrades or stale service domains', () => {
  assert.doesNotMatch(text, /SortedAt\.Work|ScheduledAt\.Work|SkilledAt\.Work|SyncedAt\.Work|SoloAt\.Work|superchargedat\.work/i);
  assert.doesNotMatch(text, /A\$\d+ per month/i);
});
