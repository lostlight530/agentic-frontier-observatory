const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateChangedOwners } = require('./record-owner-check.cjs');
const day = 'reports/daily/2027/01/2027-01-04';
const index = 'reports/daily/2027/01/README.md';
const weekly = 'reports/weekly/2027/2027-W01.md';
function inspect(entries, touched) {
  return validateChangedOwners(touched, name => entries[name], name => Object.hasOwn(entries, name));
}
test('a valid new date, unknown status, new facet and source do not fail', () => {
  const e = {
    [day + '.md']: '# New research\n### 2027-01-04\nStatus: UNKNOWN\n\n[Facet](2027-01-04/F12-new-method.md)\n## 10｜Primary Sources\n- [A](https://example.org/new-source)\n',
    [day + '/README.md']: '# 2027-01-04 New Daily Pack\nStatus: UNKNOWN\n[Integrated](../2027-01-04.md)\n[Facet](./F12-new-method.md)\n',
    [day + '/F12-new-method.md']: '# New research method\nStatus: UNKNOWN\n## 3｜Primary sources\n- [B](https://example.org/another-source)\n',
    [index]: '# 2027-01 Daily Index\n- [Day](2027-01-04.md)\n',
    [weekly]: '# 2027-W01\nWeekly state: OPEN\n[Retained](../../daily/2027/01/2027-01-04.md)\n',
  };
  const result = inspect(e, Object.keys(e));
  assert.deepEqual(result.errors, []);
  assert.ok(result.advisories.some(x => x.includes('another-source')));
});
test('unmentioned future dates, missing monthly owner and a 403 observation are not failures', () => {
  const e = {[day + '.md']: '# New research\n### 2027-01-04\nStatus: PARTIAL_DAY\nMonthly: not yet due\nObserved source response: 403; unavailable\n'};
  assert.deepEqual(inspect(e, Object.keys(e)).errors, []);
});
test('only a touched month index is checked for cross-month or impossible date links', () => {
  const e = {[index]: '# 2027-01 Daily Index\n[wrong](2026-12-31.md)\n[invalid](2027-01-32.md)'};
  const result = inspect(e, [index]);
  assert.ok(result.errors.some(x => /outside its month/.test(x)));
  assert.ok(result.errors.some(x => /invalid calendar date/.test(x)));
  assert.deepEqual(inspect(e, ['notes/archive.md']).errors, []);
});
test('an explicitly linked canonical Daily missing from the tree fails, but future absence does not', () => {
  const e = {[index]: '# January index\n[Day](2027-01-04.md)'};
  assert.ok(inspect(e, [index]).errors.some(x => /missing local target/.test(x)));
  assert.deepEqual(inspect({[index]: '# January index\nNo data yet'}, [index]).errors, []);
});
test('a new explicit unmarked canonical day must agree with its path', () => {
  const e = {[day + '.md']: '# New research\n\n## Global AI Daily Research Report / 全球人工智能每日研究报告\n### 2027-01-05'};
  assert.ok(inspect(e, [day + '.md']).errors.some(x => /declared date/.test(x)));
});
test('a declared pack facet with no target fails without requiring fixed workstream counts', () => {
  const e = {[day + '.md']: '# New research\n### 2027-01-04\n[Facet](2027-01-04/C9-new-axis.md)'};
  assert.ok(inspect(e, [day + '.md']).errors.some(x => /missing local target/.test(x)));
});
test('a weekly owner may cite a different month across the ISO-year boundary', () => {
  const w = 'reports/weekly/2026/2026-W53.md';
  const d = 'reports/daily/2027/01/2027-01-02.md';
  const e = {[w]: '# 2026-W53\nWeekly state: OPEN\n[Day](../../daily/2027/01/2027-01-02.md)', [d]: '# 2027-01-02\nStatus: PARTIAL_DAY'};
  assert.deepEqual(inspect(e, [w]).errors, []);
});
test('a malformed canonical period header is rejected without validating state vocabulary', () => {
  const m = 'reports/monthly/2027/2027-01.md';
  const e = {[m]: '# 2027-02\nMonthly state: NEW_PROVISIONAL_STATUS'};
  assert.ok(inspect(e, [m]).errors.some(x => /declared owner/.test(x)));
});
test('a displaced date in an explicit period source link is rejected', () => {
  const m = 'reports/monthly/2027/2027-01.md';
  const p = 'reports/daily/2027/01/2027-02-01.md';
  const e = {[m]: '# 2027-01\n[bad](../../daily/2027/01/2027-02-01.md)', [p]: '# Example'};
  assert.ok(inspect(e, [m]).errors.some(x => /date path mismatch/.test(x)));
});
test('a new record format, unrelated history, or undeclared monthly status remains non-blocking', () => {
  const p = 'reports/monthly/2027/2027-01-new-supplement.md';
  const e = {[p]: '# New supplemental method\nUnknown format', [weekly]: '# New weekly research\nNarrative-only status'};
  assert.deepEqual(inspect(e, Object.keys(e)).errors, []);
});
test('different explicitly recorded facet status or cutoff produces an advisory, not a rejection', () => {
  const e = {[day + '.md']: '# New research\n### 2027-01-04\nStatus: PARTIAL_DAY\n[Facet](2027-01-04/F9-new-field.md)\n', [day + '/F9-new-field.md']: '# F9\nStatus: UNKNOWN'};
  const result = inspect(e, Object.keys(e));
  assert.deepEqual(result.errors, []);
  assert.ok(result.advisories.some(x => /metadata differs/.test(x)));
});

test('inline literal, fenced historical examples and blockquote links are not navigation', () => {
  const e = {[index]: '# January index\nHistorical example: `[Example](2027-01-31.md)`\n> [Quoted example](2027-01-30.md)\n```markdown\n[Example](2027-01-29.md)\n```\n'};
  assert.deepEqual(inspect(e, [index]).errors, []);
});
test('later dated subsections and an unfamiliar Daily heading do not declare owner identity', () => {
  const e = {[day + '.md']: '# New research\n## China AI Daily Research Report / 中国人工智能每日研究报告\n### 2027-01-04\n\n## Prior context\n### 2026-12-31\n'};
  assert.deepEqual(inspect(e, [day + '.md']).errors, []);
  const unfamiliar = {[day + '.md']: '# New research format\n\n## Historical chronology\n### 2026-12-31\n'};
  assert.deepEqual(inspect(unfamiliar, [day + '.md']).errors, []);
});
