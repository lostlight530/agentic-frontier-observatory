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
test('December calendar closure retains gaps and earlier OPEN checkpoints', () => {
  for (const [month, status] of [['11', 'CLOSED_WITH_GAPS'], ['12', 'CLOSED_WITH_GAPS']]) {
    const text = fs.readFileSync(path.join(root, 'reports/monthly/2026/2026-' + month + '.md'), 'utf8');
    assert.equal(context.parseMonthlyState(text), status);
    if (month === '12') assert.match(text, /Monthly state: OPEN/);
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

function dailyContextFixture(responses) {
  const calls = [];
  const ctx = {
    document: {body: {dataset: {observatory: 'global'}}},
    console,
    fetch: async url => {
      const month = url.match(/reports\/daily\/2026\/(\d{2})\/README\.md$/)?.[1];
      calls.push(month);
      const item = responses[month];
      if (!item) throw new Error('Unexpected monthly index request: ' + url);
      if (item.error) throw item.error;
      return {
        ok: item.status === 200,
        status: item.status,
        text: async () => {
          if (item.bodyError) throw item.bodyError;
          return item.text || '';
        }
      };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(source, ctx);
  ctx.monthCandidates = () => [{year: 2026, month: 12}, {year: 2026, month: 11}];
  return {ctx, calls};
}

const decemberIndex = fs.readFileSync(path.join(root, 'reports/daily/2026/12/README.md'), 'utf8');
const novemberIndex = fs.readFileSync(path.join(root, 'reports/daily/2026/11/README.md'), 'utf8');
const novemberSuccess = {status: 200, text: novemberIndex};
const fixtureRepo = 'observatory-fixture';
const fixtureRef = 'a'.repeat(40);

test('the December 2026 index selects its latest canonical day without reading an older month', async () => {
  const {ctx, calls} = dailyContextFixture({'12': {status: 200, text: decemberIndex}, '11': novemberSuccess});
  const daily = await ctx.latestDailyContext(fixtureRepo, fixtureRef);
  assert.equal(daily.latest, ctx.dailyIndexDates(decemberIndex).at(-1));
  assert.ok(daily.dates.includes('2026-12-27'));
  assert.deepEqual(calls, ['12']);
});

test('confirmed 404 allows fallback to the last retained canonical Daily', async () => {
  const {ctx, calls} = dailyContextFixture({'12': {status: 404}, '11': novemberSuccess});
  const daily = await ctx.latestDailyContext(fixtureRepo, fixtureRef);
  assert.equal(daily.latest, '2026-11-30');
  assert.deepEqual(calls, ['12', '11']);
});

for (const heading of ['# 2026-12 Global Daily Index', '# December 2026 Daily Index / 十二月日报索引']) {
  test('a successfully read empty canonical index allows fallback: ' + heading, async () => {
    const {ctx, calls} = dailyContextFixture({'12': {status: 200, text: heading + '\n'}, '11': novemberSuccess});
    const daily = await ctx.latestDailyContext(fixtureRepo, fixtureRef);
    assert.equal(daily.latest, '2026-11-30');
    assert.deepEqual(calls, ['12', '11']);
  });
}

for (const status of [403, 429, 500, 503]) {
  test('HTTP ' + status + ' on the newest index is unavailable, not fallback', async () => {
    const {ctx, calls} = dailyContextFixture({'12': {status}, '11': novemberSuccess});
    await assert.rejects(ctx.latestDailyContext(fixtureRepo, fixtureRef), error => error.status === status);
    assert.deepEqual(calls, ['12']);
  });
}

test('network or response body failure on the newest index must not mask it with an older month', async () => {
  for (const latest of [{error: new Error('network unavailable')}, {status: 200, bodyError: new Error('body interrupted')}]) {
    const {ctx, calls} = dailyContextFixture({'12': latest, '11': novemberSuccess});
    await assert.rejects(ctx.latestDailyContext(fixtureRepo, fixtureRef), /network unavailable|body interrupted/);
    assert.deepEqual(calls, ['12']);
  }
});

test('unrecognized successful response is not proof of an empty month', async () => {
  for (const response of ['<html>service unavailable</html>', '# 2026-11 Global Daily Index\n']) {
    const {ctx, calls} = dailyContextFixture({'12': {status: 200, text: response}, '11': novemberSuccess});
    await assert.rejects(ctx.latestDailyContext(fixtureRepo, fixtureRef), /unrecognized or malformed Daily index/);
    assert.deepEqual(calls, ['12']);
  }
});

test('a local date in the wrong month cannot masquerade as the latest Daily', async () => {
  const {ctx, calls} = dailyContextFixture({'12': {status: 200, text: '# 2026-12 Global Daily Index\n- [wrong month](2026-11-30.md)'}, '11': novemberSuccess});
  await assert.rejects(ctx.latestDailyContext(fixtureRepo, fixtureRef), /Daily link outside its owning month/);
  assert.deepEqual(calls, ['12']);
});

test('all absent indexes remain unavailable', async () => {
  const {ctx, calls} = dailyContextFixture({'12': {status: 404}, '11': {status: 404}});
  await assert.rejects(ctx.latestDailyContext(fixtureRepo, fixtureRef), /No canonical Daily rows/);
  assert.deepEqual(calls, ['12', '11']);
});

function projectionFixture() {
  const nodes = {};
  const ctx = {document: {
    body: {dataset: {observatory: 'global', repo: 'agentic-frontier-observatory', twinRepo: 'china-agentic-observatory'}},
    getElementById: id => nodes[id] ||= {innerHTML: ''}
  }, console};
  vm.createContext(ctx);
  vm.runInContext(source, ctx);
  return {ctx, nodes};
}

test('watchlist uses explicit Status column, not question or next evidence', () => {
  const {ctx, nodes} = projectionFixture();
  ctx.renderWatchlist('| ID | Question | Status | Next evidence |\n|---|---|---|---|\n| O-1 | actual open | OPEN | new evidence |\n| C-1 | open question | CLOSED 2026-08-31 | reopen only after new evidence |\n| S-1 | question | STRONGLY STRENGTHENED / monitor | evidence |\n| N-1 | question | NEW / W35 PRIORITY | Open source |');
  const html = nodes['watchlist-table-wrap'].innerHTML;
  assert.match(html, /O-1/);
  assert.match(html, /S-1/);
  assert.doesNotMatch(html, /C-1|N-1/);
});

test('actual canonical watchlist retains only open and strengthened status rows', () => {
  const {ctx, nodes} = projectionFixture();
  const md = fs.readFileSync(path.join(root, 'watchlist/ACTIVE.md'), 'utf8');
  ctx.renderWatchlist(md);
  const table = ctx.parseMarkdownTable(md);
  const statusIndex = table.headers.indexOf('Status');
  assert.ok(statusIndex >= 0);
  const expected = table.rows.filter(row => !/^CLOSED\b/i.test(row[statusIndex]) && /(?:^|[\s/])(?:OPEN|STRENGTHENED)(?=$|[\s/])/i.test(row[statusIndex])).slice(0, 12).map(row => row[0]);
  const actual = [...nodes['watchlist-table-wrap'].innerHTML.matchAll(/<tr><td>([^<]+)<\/td>/g)].map(match => match[1]);
  assert.deepEqual(actual, Array.from(expected));
});

test('missing or unreadable Watchlist is distinguishable from no open rows', () => {
  const {ctx, nodes} = projectionFixture();
  ctx.renderWatchlist(null);
  assert.match(nodes['watchlist-table-wrap'].innerHTML, /UNAVAILABLE/);
  ctx.renderWatchlist('| ID | Question | Status | Next evidence |\n|---|---|---|---|\n| C-1 | question | CLOSED | evidence |');
  assert.match(nodes['watchlist-table-wrap'].innerHTML, /No open watchlist/);
  assert.doesNotMatch(nodes['watchlist-table-wrap'].innerHTML, /UNAVAILABLE/);
});

test('watchlist transport failure is retained separately in context', async () => {
  const {ctx} = projectionFixture();
  ctx.latestDailyContext = async () => ({latest: '2026-12-27'});
  ctx.fetchText = async (repo, file) => {
    if (file === 'watchlist/ACTIVE.md') throw new Error('HTTP 503');
    return '# Evidence fixture';
  };
  const result = await ctx.buildContext('fixture', {sha: 'a'.repeat(40)});
  assert.equal(result.watchlistMd, null);
});

test('Twin card distinguishes fallback snapshot from current main', () => {
  const {ctx, nodes} = projectionFixture();
  const record = source => ({revision: {source, sha: 'a'.repeat(40), short: 'aaaaaaa'}, daily: {latest: '2026-12-27'}, weeklyLabel: '2026-W52', weeklyState: 'OPEN', monthlyLabel: '2026-12', monthlyState: 'OPEN', registryCutoff: '2026-12-27'});
  ctx.renderTwin(record('api'), record('fallback'), 'china');
  const html = nodes['twin-grid'].innerHTML;
  assert.match(html, /main@aaaaaaa/);
  assert.match(html, /fallback@aaaaaaa/);
});

test('scrolling tables provide keyboard focus, names and a valid governance link', () => {
  const html = fs.readFileSync(path.join(root, 'docs/index.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'docs/styles.css'), 'utf8');
  assert.match(html, /id="watchlist-table-wrap"[^>]+role="region"[^>]+aria-labelledby="watchlist-title"[^>]+tabindex="0"/);
  assert.match(html, /id="source-table-wrap"[^>]+role="region"[^>]+aria-labelledby="sources-title"[^>]+tabindex="0"/);
  assert.match(css, /\.table-wrap:focus-visible\s*\{/);
  assert.match(html, /\/blob\/main\/governance\/TEN_REPOSITORY_CONTEXT\.md/);
});

for (const useFallback of [false, true]) {
  test('primary Daily transport failure keeps fixed source navigation and an explicit retry (fallback=' + useFallback + ')', async () => {
    const html = fs.readFileSync(path.join(root, 'docs/index.html'), 'utf8');
    const name = html.match(/data-repo="([^"]+)"/)[1];
    const isChina = name === 'china-agentic-observatory';
    const mode = isChina ? 'china' : 'global';
    const twin = isChina ? 'agentic-frontier-observatory' : 'china-agentic-observatory';
    const nodes = {};
    const handlers = {};
    const calls = [];
    let reloaded = 0;
    const sha = useFallback ? source.match(new RegExp("'" + name + "': '([a-f0-9]{40})'"))[1] : 'a'.repeat(40);
    const ctx = {
      document: {body: {dataset: {observatory: mode, repo: name, twinRepo: twin}},
        getElementById: id => nodes[id] ||= {innerHTML: '', textContent: '', href: '#',
          addEventListener: (type, handler) => {handlers[id + ':' + type] = handler;}}},
      window: {location: {reload: () => {reloaded++;}}},
      console: {error() {}, warn() {}},
      fetch: async url => {
        calls.push(url);
        if (url.includes('api.github.com')) return useFallback ? {ok:false, status:503} : {ok:true, json: async () => ({commit: {sha}})};
        if (url.endsWith('/2026/12/README.md')) return {ok:true, text: async () => '# 2026-12 Daily Index\n- [Fixture](2026-12-27.md)'};
        if (url.endsWith('/2026-12-27.md')) return {ok:false, status:503};
        return {ok:true, text: async () => '# Fixture'};
      }
    };
    vm.createContext(ctx);
    vm.runInContext(source, ctx);
    ctx.monthCandidates = () => [{year:2026, month:12}];
    await ctx.init();
    const base = 'https://github.com/lostlight530/' + name;
    assert.match(nodes['status-grid'].innerHTML, /UNAVAILABLE/);
    assert.match(nodes['load-status'].innerHTML, /Primary projection unavailable/);
    assert.ok(nodes['load-status'].innerHTML.includes(base + '/commit/' + sha));
    assert.ok(nodes['load-status'].innerHTML.includes((useFallback ? 'fallback' : 'main') + '@' + sha.slice(0,7)));
    assert.equal(nodes['latest-daily-link'].href, base + '/tree/' + sha + '/reports/daily');
    assert.equal(nodes['weekly-link'].href, base + '/tree/' + sha + '/reports/weekly');
    assert.equal(nodes['watchlist-link'].href, base + '/blob/' + sha + '/watchlist/ACTIVE.md');
    assert.equal(nodes['registry-link'].href, base + '/blob/' + sha + '/SOURCE_REGISTRY.md');
    assert.ok(nodes['latest-judgment'].innerHTML.includes(base + '/blob/' + sha + '/SOURCE_REGISTRY.md'));
    assert.equal(nodes['source-search'].disabled, true);
    assert.match(nodes['source-table-wrap'].innerHTML, /UNAVAILABLE/);
    assert.ok(calls.filter(url => url.includes('raw.githubusercontent.com/lostlight530/' + name + '/')).every(url => url.includes('/' + sha + '/')));
    assert.equal(typeof handlers['refresh-projection:click'], 'function');
    handlers['refresh-projection:click']();
    assert.equal(reloaded, 1);
  });
}

test('January first day retains ISO 2026-W53 and does not synthesize a monthly owner', async () => {
  const {ctx} = projectionFixture();
  const requests = [];
  const ref = 'a'.repeat(40);
  ctx.monthCandidates = () => [{year: 2027, month: 1}, {year: 2026, month: 12}];
  const fixtures = new Map([
    ['reports/daily/2027/01/README.md', '# 2027-01 Global Daily Index\n- [January 1](2027-01-01.md)'],
    ['reports/daily/2027/01/2027-01-01.md', '# January 1 partial-day research'],
    ['reports/weekly/2026/2026-W53.md', '# 2026-W53 Global — Monday opening\nWeekly state: OPEN\n| Hypothesis | Status | Evidence/gap carried |\n| --- | --- | --- |\n| H50-1 | OPEN | Retained historical question |'],
    ['SOURCE_REGISTRY.md', 'Updated through: **2026-12-27**'],
    ['watchlist/ACTIVE.md', '# Active Watchlist']
  ]);
  ctx.fetchText = async (repo, file, requestedRef) => {
    requests.push(file);
    assert.equal(requestedRef, ref);
    if (file === 'reports/monthly/2027/2027-01.md') throw new Error('HTTP 404');
    assert.ok(fixtures.has(file), 'Unexpected source request: ' + file);
    return fixtures.get(file);
  };
  const result = await ctx.buildContext('fixture', {sha: ref});
  assert.equal(result.daily.latest, '2027-01-01');
  assert.equal(result.weeklyPath, 'reports/weekly/2026/2026-W53.md');
  assert.equal(result.weeklyLabel, '2026-W53');
  assert.equal(result.weeklyState, 'OPEN');
  assert.equal(result.monthlyLabel, '2027-01');
  assert.equal(result.monthlyState, 'UNAVAILABLE');
  assert.equal(ctx.parseHypotheses(result.weeklyMd)[0].status, 'OPEN');
  assert.ok(!requests.includes('reports/daily/2026/12/README.md'));
  assert.ok(!requests.includes('reports/weekly/2027/2027-W53.md'));
});


test('monthly projection links only a loaded source at its own pinned revision', async () => {
  const {ctx, nodes} = projectionFixture();
  const primaryRef = 'a'.repeat(40);
  const twinRef = 'b'.repeat(40);
  const missingRef = 'c'.repeat(40);
  const monthPath = 'reports/monthly/2026/2026-12.md';
  const januaryPath = 'reports/monthly/2027/2027-01.md';
  const primaryRepo = 'agentic-frontier-observatory';
  const twinRepo = 'china-agentic-observatory';
  const loadedMonthly = fs.readFileSync(path.join(root, monthPath), 'utf8');
  ctx.latestDailyContext = async (_repo, ref) => ({latest: ref === missingRef ? '2027-01-01' : '2026-12-31'});
  ctx.fetchText = async (_repo, file, ref) => {
    if (file === januaryPath) throw new Error('HTTP 404');
    if (file === monthPath) return loadedMonthly;
    return '# Evidence fixture';
  };
  const revision = (sha, source) => ({sha, source, short: sha.slice(0, 7)});
  const primary = await ctx.buildContext(primaryRepo, revision(primaryRef, 'api'));
  const twin = await ctx.buildContext(twinRepo, revision(twinRef, 'fallback'));
  const missing = await ctx.buildContext(primaryRepo, revision(missingRef, 'api'));
  const sourceUrl = (repo, sha) => 'https://github.com/lostlight530/' + repo + '/blob/' + sha + '/' + monthPath;

  assert.equal(primary.monthlyState, 'CLOSED_WITH_GAPS');
  ctx.renderStatus(primary);
  assert.ok(nodes['status-grid'].innerHTML.includes(sourceUrl(primaryRepo, primaryRef)));
  ctx.renderTwin(primary, twin, 'china');
  assert.ok(nodes['twin-grid'].innerHTML.includes(sourceUrl(primaryRepo, primaryRef)));
  assert.ok(nodes['twin-grid'].innerHTML.includes(sourceUrl(twinRepo, twinRef)));
  assert.match(nodes['twin-grid'].innerHTML, /Scoped registry checkpoint/);

  assert.equal(missing.monthlyState, 'UNAVAILABLE');
  ctx.renderStatus(missing);
  assert.match(nodes['status-grid'].innerHTML, /UNAVAILABLE/);
  assert.ok(!nodes['status-grid'].innerHTML.includes(januaryPath));
  assert.doesNotMatch(nodes['status-grid'].innerHTML, /Open monthly source/);
  ctx.renderTwin(missing, twin, 'china');
  assert.ok(!nodes['twin-grid'].innerHTML.includes(januaryPath));
  assert.ok(nodes['twin-grid'].innerHTML.includes(sourceUrl(twinRepo, twinRef)));
});


test('owning-week calendar preserves cross-year explicit statuses without inferring from missing dates', () => {
  const weekly = '# 2026-W53\nRetained date coverage: 5/7 candidate dates; Dec28–31 retain original partial-day gaps, Jan1 PARTIAL_DAY and Jan2–3 NOT_DUE at this cutoff\n\n' +
    '| Date and facets | Original UTC cutoff | Status | Evidence boundary |\n| --- | --- | --- | --- |\n' +
    '| [2026-12-28](../../daily/2026/12/2026-12-28.md) | 2026-12-27T16:00:00Z | PARTIAL_DAY | bounded |\n' +
    '| [2026-12-31](../../daily/2026/12/2026-12-31.md) | 2026-12-30T16:00:00Z | PARTIAL_DAY | bounded |\n\n' +
    'Retained date coverage: Jan1–3 NOT_DUE at earlier cutoff';
  const daily = {latest:'2027-01-01', dates:['2027-01-01']};
  const calendar = context.owningWeekCalendar({daily, dailyMd:'Status: BOUNDED_DOCUMENTARY_REVIEW / PARTIAL_DAY', weeklyMd:weekly});
  assert.equal(calendar.days.map(d=>d.date).join(','), '2026-12-28,2026-12-29,2026-12-30,2026-12-31,2027-01-01,2027-01-02,2027-01-03');
  assert.equal(calendar.days.map(d=>d.state).join(','), 'PARTIAL_DAY,,,PARTIAL_DAY,PARTIAL_DAY,NOT_DUE,NOT_DUE');
  assert.equal(calendar.days.map(d=>String(d.linked)).join(','), 'true,false,false,true,true,false,false');
  assert.equal(calendar.days.filter(d=>d.current).length, 1);
  const noWeekly = context.owningWeekCalendar({daily, dailyMd:'A future day may be NOT_DUE'});
  assert.ok(noWeekly.days.every(d=>!d.state));
});

test('calendar links only discovered source identities and renders explicit retained coverage', () => {
  const {ctx, nodes} = projectionFixture();
  ctx.renderTimeline({
    daily:{latest:'2027-01-01', dates:['2027-01-01']},
    dailyMd:'Status: PARTIAL_DAY\nObservation cutoff: 2026-12-31T16:00:00Z',
    weeklyMd:'Retained date coverage: Jan1 PARTIAL_DAY and Jan2–3 NOT_DUE',
    revision:{sha:'a'.repeat(40)}
  });
  const html = nodes['week-calendar'].innerHTML;
  assert.match(html, /PARTIAL_DAY/);
  assert.match(html, /NOT_DUE/);
  assert.equal((html.match(/<a href=/g)||[]).length,1);
  assert.ok(html.includes('/blob/'+'a'.repeat(40)+'/reports/daily/2027/01/2027-01-01.md'));
  assert.match(nodes['week-coverage'].textContent,/Jan2–3 NOT_DUE/);
  assert.equal(ctx.observationCutoff('Observation cutoff: 2026-12-31T16:00:00Z'),'2026-12-31T16:00:00Z');
});

test('workstream selection keeps pinned source links, unavailable state, and native selection semantics', async () => {
  const {ctx,nodes} = projectionFixture();
  const ids = ['F1','F2','F3','F4','F5','F6','F7'];
  const handlers = {};
  const buttons = ids.map((id,i)=>({dataset:{workstream:id}, pressed:i===0, addEventListener(type,fn){handlers[id+':'+type]=fn},setAttribute(name,value){if(name==='aria-pressed')this.pressed=value==='true'}}));
  nodes['workstream-grid'] = {innerHTML:'',querySelectorAll(){return buttons}};
  ctx.fetchText = async (_repo,path,ref)=>{
    assert.equal(ref,'b'.repeat(40));
    if (path.endsWith('F2-models-algorithms.md')) throw new Error('source unavailable');
    return '# F1 — Fixture\n\n## 0｜Bounded handoff\n\nRetained excerpt';
  };
  await ctx.renderWorkstreams({year:'2027',month:'01',latest:'2027-01-01'},{sha:'b'.repeat(40)});
  const initial = nodes['workstream-grid'].innerHTML;
  assert.equal((initial.match(/data-workstream=/g)||[]).length,7);
  assert.match(initial,/aria-controls="workstream-detail"/);
  assert.match(initial,/Retained excerpt/);
  handlers['F2:click']();
  assert.ok(buttons[1].pressed && buttons.filter(b=>b.pressed).length===1);
  const missing = nodes['workstream-detail'].innerHTML;
  assert.match(missing,/UNAVAILABLE/);
  assert.match(missing,/No finding is inferred/);
  assert.ok(missing.includes('/blob/'+'b'.repeat(40)+'/reports/daily/2027/01/2027-01-01/F2-models-algorithms.md'));
  handlers['F3:click']();
  assert.ok(buttons[2].pressed && buttons.filter(b=>b.pressed).length===1);
  assert.match(nodes['workstream-detail'].innerHTML,/Retained excerpt/);
});
