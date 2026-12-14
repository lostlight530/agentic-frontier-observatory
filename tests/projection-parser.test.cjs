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
test('canonical weekly settlement stays separate from hypothesis dispositions', () => {
  for (const [week, status] of [[49, 'FINAL'], [50, 'FINAL']]) {
    const text = fs.readFileSync(path.join(root, 'reports/weekly/2026/2026-W' + week + '.md'), 'utf8');
    assert.equal(context.parseWeeklyState(text), status);
    const hypotheses = context.parseHypotheses(text);
    assert.equal(hypotheses.length, 4);
    assert.equal(hypotheses.map(item => item.id).join(','), [1, 2, 3, 4].map(n => 'H' + week + '-' + n).join(','));
    assert.ok(hypotheses.every(item => item.status === 'OPEN'));
  }
});
test('December monthly is OPEN and historical November checkpoint does not mask settlement', () => {
  for (const [month, status] of [['11', 'CLOSED_WITH_GAPS'], ['12', 'OPEN']]) {
    const text = fs.readFileSync(path.join(root, 'reports/monthly/2026/2026-' + month + '.md'), 'utf8');
    assert.equal(context.parseMonthlyState(text), status);
  }
  assert.equal(context.parseMonthlyState('## Monthly research\nDecember is an open question.'), 'UNVERIFIED');
});
test('hypothesis summaries do not create rows or promote unknown statuses', () => {
  assert.equal(context.parseHypotheses('- H49-1..4 remain OPEN\n- H49-2 remains OPEN in this paragraph.').length, 0);
  const text = '### H49-1 — Earlier fixture — REFUTED\n| Hypothesis | Final disposition | Evidence/gap carried |\n| --- | --- | --- |\n| H49-1 | pending | Named evidence gap |';
  const [item] = context.parseHypotheses(text);
  assert.equal(item.status, 'UNVERIFIED');
  assert.equal(item.title, 'Named evidence gap');
});
