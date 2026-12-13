import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The Front Desk plugin (Titan Zero Scheduling & Enquiries Manager) links to these titanzero.io pages
// from its readme.txt and admin screens. WordPress.org reviewers open them, so each must be published.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

const PLUGIN_LINKS = [
  '/scheduling-enquiries-terms/',
  '/privacy/',
  '/frontdeskai/',
  '/frontdeskagent/',
  '/frontdesk/',
  '/plugins/',
  '/apps/desk/',
  '/apps/skilled/',
  '/apps/field/',
  '/apps/build/',
  '/faq/',
  '/pricing/',
  '/support/',
];

test('every titanzero.io page the plugin links to is published and in the sitemap', () => {
  const sitemap = read('sitemap.xml');
  for (const path of PLUGIN_LINKS) {
    assert.ok(existsSync(join(ROOT, path, 'index.html')), `${path}index.html is published`);
    assert.ok(sitemap.includes(`https://titanzero.io${path}`), `${path} is in sitemap.xml`);
  }
});

test('plugin terms and privacy describe both Titan Zero services the readme lists', () => {
  for (const p of ['pages/scheduling-enquiries-terms.html', 'pages/privacy.html']) {
    const t = text(read(p));
    assert.match(t, /titanzero\.pro/, `${p} names the pairing service`);
    assert.match(t, /superchargedat\.work/, `${p} names the hosted AI service`);
    assert.match(t, /pairing code/, `${p} says pairing needs a code`);
    assert.match(t, /No customer or booking data is sent/, `${p} says pairing sends no customer data`);
    assert.match(t, /2,000 characters/, `${p} gives the text limit`);
    assert.match(t, /Supercharged/, `${p} names Supercharged as the AI service`);
    assert.match(t, /OpenAI/, `${p} names the AI model provider the code uses`);
  }
});

test('no page says Twilio is the only SMS provider', () => {
  const pages = readdirSync(join(ROOT, 'pages')).filter((f) => f.endsWith('.html'));
  for (const f of pages) {
    const t = text(read(`pages/${f}`));
    assert.doesNotMatch(t, /only SMS provider/i, `pages/${f} says Twilio is the only SMS provider`);
    assert.doesNotMatch(t, /Other (SMS )?providers are planned/i, `pages/${f} says other providers are only planned`);
  }
});
