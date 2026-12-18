import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

const PLUGIN_LINKS = [
  '/scheduling-enquiries-terms/', '/privacy/', '/frontdesk/', '/plugins/',
  '/frontdesk-compatibility/', '/frontdesk-billing/', '/frontdesk-docs/',
  '/frontdesk-troubleshooting/', '/frontdesk-status/', '/frontdesk-privacy/',
  '/faq/', '/pricing/', '/support/'
];

test('Front Desk support and legal routes are published on titanzero.io', () => {
  const sitemap = read('sitemap.xml');
  for (const path of PLUGIN_LINKS) {
    assert.ok(existsSync(join(ROOT, path, 'index.html')), path + ' is published');
    assert.ok(sitemap.includes('https://titanzero.io' + path), path + ' is listed in sitemap');
  }
});

test('plugin terms explain the independent Free plugin and optional Supercharged connection', () => {
  const t = text(read('pages/scheduling-enquiries-terms.html'));
  assert.match(t, /Free local booking/i);
  assert.match(t, /does not require a Titan Zero account, licence key or paid upgrade/i);
  assert.match(t, /titanzero\.pro/i);
  assert.match(t, /Titan Zero is the single native business application/i);
  assert.match(t, /No separate Front Desk AI service or subscription is offered/i);
  assert.match(t, /managed AI or optional BYOK/i);
  assert.match(t, /Paid billing is not activated/i);
  assert.match(t, /missed-call automation are excluded/i);
  assert.doesNotMatch(t, /superchargedat\.work|A\$29|A\$99/i);
});

test('privacy copy uses titanzero.pro and does not describe separate hosted AI apps', () => {
  const t = text(read('pages/privacy.html'));
  assert.match(t, /titanzero\.io/);
  assert.match(t, /titanzero\.pro/);
  assert.match(t, /Front Desk Free local booking/i);
  assert.match(t, /AI Assistant, Agent Teams and Smart Tasks are capabilities inside Supercharged/i);
  assert.doesNotMatch(t, /superchargedat\.work|paid AI Assistant|AI Agent Team subscription/i);
});
