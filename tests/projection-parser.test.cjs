const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'docs/app.js'), 'utf8')
  .replace(/\ninit\(\);\s*$/, '\n');
const context = {document: {body: {dataset: {observatory: 'global'}}}, console};
vm.createContext(context);
vm.runInContext(source, context);

test('current canonical W48 final takes precedence over historical open state', () => {
  const text = fs.readFileSync(path.join(root, 'reports/weekly/2026/2026-W48.md'), 'utf8');
  assert.equal(context.parseWeeklyState(text), 'FINAL');
});
test('explicit legacy, Chinese and progress fields remain supported', () => {
  assert.equal(context.parseWeeklyState('State: OPEN'), 'OPEN');
  assert.equal(context.parseWeeklyState('**状态：** PARTIAL'), 'PARTIAL');
  assert.equal(context.parseWeeklyState('Weekly state: WEEK_IN_PROGRESS'), 'WEEK_IN_PROGRESS');
});
test('unrecorded status is not inferred from dates or prose', () => {
  assert.equal(context.parseWeeklyState('# 2026-W48\nNo final state recorded'), 'UNVERIFIED');
});
test('unknown hypothesis status is not promoted to open', () => {
  const items = context.parseHypotheses('### H48-1 — Example — UNRECOGNIZED');
  assert.equal(items[0].status, 'UNVERIFIED');
});
test('explicit hypothesis status is retained', () => {
  const items = context.parseHypotheses('### H48-1 — Example — STRENGTHENED BUT OPEN');
  assert.equal(items[0].status, 'STRENGTHENED BUT OPEN');
});
test('canonical bullet index discovers November 30 without counting prose or external links', () => {
  const text = fs.readFileSync(path.join(root, 'reports/daily/2026/11/README.md'), 'utf8');
  assert.equal(context.dailyIndexDates(text).at(-1), '2026-11-30');
  assert.equal(context.dailyIndexDates('2026-12-01 [external](https://example.org/2026-12-01.md) [bad](2026-02-30.md)').length, 0);
});
test('current monthly checkpoint and W49 bullet hypotheses are projected', () => {
  const month = fs.readFileSync(path.join(root, 'reports/monthly/2026/2026-11.md'), 'utf8');
  assert.equal(context.parseMonthlyState(month), 'OPEN');
  const week = fs.readFileSync(path.join(root, 'reports/weekly/2026/2026-W49.md'), 'utf8');
  assert.equal(context.parseWeeklyState(week), 'OPEN');
  const hypotheses = context.parseHypotheses(week);
  assert.equal(hypotheses.length, 4);
  assert.equal(hypotheses[0].status, 'OPEN');
});
