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
    for (const mode of Object.values(plan)) assert.equal(mode.monthly_ai_allowance, null);
  }
  assert.match(html, /not currently purchasable offers/);
  assert.match(html, /Paid subscriptions are not yet available to purchase/);
  assert.doesNotMatch(html, /href="[^"]*checkout/i);
});

test('pricing and fair-use separate approved budgets, funding and logical quotas', () => {
  const catalogue = JSON.parse(readFileSync(join(ROOT, 'assets/upgrade-catalogue.json'), 'utf8')).commercial_catalogue;
  assert.deepEqual(catalogue.ai_budget_policy.owner_monthly_company_budget_required_for, ['managed', 'byok']);
  assert.equal(catalogue.ai_budget_policy.managed_internal_ceiling_required, true);
  assert.equal(catalogue.ai_budget_policy.per_request_limits_required, true);
  assert.equal(catalogue.ai_budget_policy.byok_fixed_titan_plan_ceiling, false);
  assert.equal(catalogue.ai_budget_policy.fixed_included_provider_allowance_approved, false);
  const fairUse = readFileSync(join(ROOT, 'pages/fair-use.html'), 'utf8');
  assert.equal(readFileSync(join(ROOT, 'pricing/index.html'), 'utf8'), html);
  assert.equal(readFileSync(join(ROOT, 'fair-use/index.html'), 'utf8'), fairUse);
  for (const page of [html, fairUse]) {
    assert.match(page, /owner-set monthly company AI budget and per-request limits/);
    assert.match(page, /internal cost ceiling/);
    assert.match(page, /no fixed included provider-cost allowance is approved/i);
    assert.match(page, /no fixed Titan plan-level token or provider-spend cap/i);
    assert.doesNotMatch(page, /A\$(?:20|50)(?![\d,.])|Included managed AI cost/);
  }
});
