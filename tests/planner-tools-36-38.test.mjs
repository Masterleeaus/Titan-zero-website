// Tests for issues #36-#38 (travel and route cost, recurring revenue, 13-week cash flow).
// Pure calculation tests plus static checks on the published source pages.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const P = require('../assets/planner-calcs.js');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = (name) => readFileSync(join(ROOT, 'pages', name), 'utf8');
const cell = (result, label) => {
  for (const t of result.tables) {
    const row = t.rows.find((r) => r[0] === label);
    if (row) return row;
  }
  throw new Error(`row not found: ${label}`);
};

// ---- #36 travel and route cost ---------------------------------------------
const travel = { jobsPerDay: 0, jobHours: 0, wageRate: 0, vehicleCostPerKm: 0, paidHoursPerDay: 0, daysPerWeek: 0, gapKm: 0, gapMinutes: 0, setupMinutes: 0 };

test('travel: extreme inputs stay finite and inside the validation limits', () => {
  const r = P.travelRoute({ jobsPerDay: 500, jobHours: 24, wageRate: 10000, vehicleCostPerKm: 100, paidHoursPerDay: 24, daysPerWeek: 7, gapKm: 1000, gapMinutes: 600, setupMinutes: 240 });
  assert.equal(r.ok, true);
  assert.ok(Number.isFinite(r.headline.v));
  assert.ok(r.headline.v > 0);
});

test('travel: out-of-range jobs and minutes are rejected', () => {
  assert.equal(P.travelRoute({ ...travel, jobsPerDay: 501 }).ok, false);
  assert.equal(P.travelRoute({ ...travel, gapMinutes: 601 }).ok, false);
  assert.equal(P.travelRoute({ ...travel, setupMinutes: -5 }).ok, false);
});

test('travel: rounding to the cent on a one-day figure', () => {
  // One gap of 10 minutes at $10/hour is $1.6667, which rounds to $1.67 for the day.
  const r = P.travelRoute({ ...travel, jobsPerDay: 2, jobHours: 1, wageRate: 10, paidHoursPerDay: 8, daysPerWeek: 1, gapMinutes: 10 });
  assert.equal(cell(r, 'Driver time for travel and setup')[1].v, 1.67);
  assert.equal(cell(r, 'Total travel and route cost')[1].v, 1.67);
});

test('travel: a single job with no driving gives no vehicle cost, however high the rate', () => {
  const r = P.travelRoute({ ...travel, jobsPerDay: 1, jobHours: 3, vehicleCostPerKm: 100, gapKm: 999, wageRate: 0, paidHoursPerDay: 8, daysPerWeek: 5 });
  assert.equal(cell(r, 'Vehicle cost for distance driven')[1].v, 0);
});

test('travel: the planner page links the capacity planner and the optional SortedAt.Work step', () => {
  const html = page('tool-travel-route-cost.html');
  assert.match(html, /href="\/tools\/capacity-planner\/"/);
  assert.match(html, /Titan Zero plan scope, pricing and availability/);
  assert.match(html, /Optional next steps, not required purchases/);
  assert.doesNotMatch(html, /optimised|optimized route|route optimi[sz]ation (is|has been) (done|applied)/i);
});
// ---- #37 recurring service revenue and retention ---------------------------
const recurring = { weeklyClients: 0, fortnightlyClients: 0, monthlyClients: 0, price: 0, variableCost: 0, cancelPct: 0, churnPct: 0, newClients: 0, newFrequency: 'monthly', collectedSamePct: 100, rateChangePct: 0, rateChangeMonth: 0 };

test('recurring: weekly, fortnightly and monthly clients are priced together by visit count', () => {
  const r = P.recurringRevenue({ ...recurring, weeklyClients: 10, monthlyClients: 5, price: 100 });
  assert.equal(r.tables[0].rows[0][3].v, 4833.33); // (10 x 52/12 + 5 x 12/12) x 100
  const f = P.recurringRevenue({ ...recurring, fortnightlyClients: 6, price: 50 });
  assert.equal(f.tables[0].rows[0][3].v, 650); // 6 x 26/12 x 50
});

test('recurring: cancellations reduce fulfilled revenue but not gross contract value', () => {
  const r = P.recurringRevenue({ ...recurring, weeklyClients: 10, price: 100, cancelPct: 25 });
  const row = r.tables[0].rows[0];
  assert.equal(row[3].v, 4333.33);
  assert.equal(row[4].v, 3250);
});

test('recurring: contribution is fulfilled revenue less variable delivery cost', () => {
  const r = P.recurringRevenue({ ...recurring, weeklyClients: 10, price: 100, variableCost: 40 });
  assert.equal(r.tables[0].rows[0][5].v, 2600);
});

test('recurring: churn is applied to each contract type at the same rate', () => {
  const r = P.recurringRevenue({ ...recurring, weeklyClients: 100, monthlyClients: 100, churnPct: 50 });
  assert.equal(r.tables[0].rows[1][1].v, 100); // 50 + 50
  assert.equal(r.tables[0].rows[2][1].v, 50); // 25 + 25
});

test('recurring: new clients join only the contract type chosen', () => {
  const r = P.recurringRevenue({ ...recurring, newClients: 4, newFrequency: 'weekly', price: 10 });
  const rows = r.tables[0].rows;
  assert.equal(rows[0][1].v, 0);
  assert.equal(rows[1][1].v, 4);
  assert.equal(rows[11][1].v, 44);
  assert.equal(rows[1][3].v, 173.33); // 4 weekly clients x 52/12 x $10
});

test('recurring: a new-client contract type outside the list is rejected', () => {
  assert.equal(P.recurringRevenue({ ...recurring, newFrequency: 'daily' }).ok, false);
});

test('recurring: maximum client numbers and price stay finite', () => {
  const r = P.recurringRevenue({ ...recurring, weeklyClients: 100000, fortnightlyClients: 100000, monthlyClients: 100000, price: 99999.99, newClients: 10000, newFrequency: 'weekly' });
  assert.equal(r.ok, true);
  assert.ok(Number.isFinite(r.headline.v));
});

test('recurring: the planner page names Front Desk Free and SortedAt.Work as optional steps', () => {
  const html = page('tool-recurring-service-revenue.html');
  assert.match(html, /href="\/frontdesk\/"/);
  assert.match(html, /href="\/apps\/field\/"/);
  assert.match(html, /Optional next steps, not required purchases/);
  assert.match(html, /Scheduling &amp; Enquiries Manager/);
});

// ---- #38 thirteen-week cash flow forecast ----------------------------------
const summary = (result, label) => {
  const item = result.summary.find((x) => x.label === label);
  assert.ok(item, `summary item not found: ${label}`);
  return item;
};
const blankWeeks38 = () => Array.from({ length: 13 }, () => ({ receipts: 0, overdue: 0, wages: 0, suppliers: 0, tax: 0, oneOff: 0 }));

test('cash flow: each week opens at the previous week close', () => {
  const rows = blankWeeks38();
  rows[0].receipts = 300; rows[0].wages = 120;
  rows[1].suppliers = 40; rows[2].overdue = 75; rows[2].tax = 25;
  const r = P.cashFlow({ opening: 1000, sensitivityPct: 0, rows });
  const t = r.tables[0].rows;
  assert.equal(t[0][1].v, 1000);
  assert.equal(t[0][4].v, 1180);
  assert.equal(t[1][1].v, 1180);
  assert.equal(t[1][4].v, 1140);
  assert.equal(t[2][1].v, 1140);
  assert.equal(t[2][4].v, 1190);
});

test('cash flow: a tie for the lowest close is reported at the first such week', () => {
  const rows = blankWeeks38();
  rows[0].wages = 50; rows[1].wages = 0; rows[2].wages = 0;
  const r = P.cashFlow({ opening: 0, sensitivityPct: 0, rows });
  assert.equal(r.headline.v, 50);
  assert.equal(summary(r, 'Lowest week (base case)').v, 'Week 1');
  assert.equal(summary(r, 'First week below zero (base case)').v, 'Week 1');
});

test('cash flow: no negative week reports no gap and no first week below zero', () => {
  const rows = blankWeeks38();
  rows[5].receipts = 500;
  const r = P.cashFlow({ opening: 100, sensitivityPct: 0, rows });
  assert.equal(r.headline.v, 0);
  assert.equal(summary(r, 'First week below zero (base case)').v, 'None');
});

test('cash flow: maximum weekly amounts over 13 weeks stay finite and exact to the cent', () => {
  const rows = blankWeeks38().map(() => ({ receipts: 1e9, overdue: 0, wages: 0.01, suppliers: 0, tax: 0, oneOff: 0 }));
  const r = P.cashFlow({ opening: 1e9, sensitivityPct: 0, rows });
  assert.equal(r.ok, true);
  assert.ok(Number.isFinite(r.headline.v));
  assert.equal(r.tables[0].rows[12][4].v, 1e9 * 13 + 1e9 - 0.13);
});

test('cash flow: the sensitivity case reports its own lowest point and gap', () => {
  const rows = blankWeeks38();
  rows[0].receipts = 100; rows[0].wages = 80;
  const base = P.cashFlow({ opening: 0, sensitivityPct: 0, rows });
  const sens = P.cashFlow({ opening: 0, sensitivityPct: 50, rows });
  assert.equal(summary(base, 'Lowest closing cash (base case)').v, 20);
  assert.equal(summary(sens, 'Lowest closing cash (sensitivity case)').v, -30);
  assert.equal(summary(sens, 'Negative cash gap (sensitivity case)').v, 30);
});

test('cash flow: the planner page links invoice collection, break-even and SortedAt.Work, and says it is not advice', () => {
  const html = page('tool-cash-flow-forecast.html');
  assert.match(html, /href="\/tools\/invoice-collection\/"/);
  assert.match(html, /href="\/tools\/break-even\/"/);
  assert.match(html, /href="\/apps\/field\/"/);
  assert.match(html, /not a financial forecast or advice|not financial advice/i);
});

test('cash flow: the shared planner UI offers a local text save and print, with no upload path', () => {
  const ui = readFileSync(join(ROOT, 'assets', 'planner-ui.js'), 'utf8');
  assert.match(ui, /Save result as a text file/);
  assert.match(ui, /window\.print\(\)/);
  assert.doesNotMatch(ui, /fetch\(|XMLHttpRequest|sendBeacon/);
});
