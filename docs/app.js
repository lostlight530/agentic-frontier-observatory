const OWNER = 'lostlight530';
const body = document.body;
const mode = body.dataset.observatory;
const repo = body.dataset.repo;
const twinRepo = body.dataset.twinRepo;
const twinHomepage = body.dataset.twinHomepage || '';

const CONFIG = {
  global: {
    label: 'Agentic Frontier Observatory',
    short: 'Global',
    evidence: [
      ['FACT', 'fact'], ['EXTERNAL CLAIM', 'claim'], ['ANALYSIS', 'analysis'], ['UNCERTAIN', 'uncertain']
    ],
    workstreams: [
      ['F1', 'History / Theory / Paradigm', 'F1-history-theory.md'],
      ['F2', 'Models / Algorithms / Multimodality', 'F2-models-algorithms.md'],
      ['F3', 'Compute / Data / Infrastructure', 'F3-infrastructure.md'],
      ['F4', 'Agents / Runtimes / Protocols', 'F4-agentic-systems.md'],
      ['F5', 'Evaluation / Safety / Governance', 'F5-evaluation-governance.md'],
      ['F6', 'Open Source / Industry / Society', 'F6-ecosystem-society.md'],
      ['F7', 'Cross-system synthesis', 'F7-synthesis.md']
    ]
  },
  china: {
    label: 'China Agentic Observatory',
    short: 'China',
    evidence: [
      ['OFFICIAL_FACT', 'fact'], ['PROJECT_FACT', 'fact'], ['EXTERNAL_CLAIM', 'claim'], ['OBSERVATORY_ANALYSIS', 'analysis'], ['UNCERTAIN', 'uncertain']
    ],
    workstreams: [
      ['C1', 'History / Policy', 'C1-history-policy.md'],
      ['C2', 'Standards / Protocols', 'C2-standards-protocols.md'],
      ['C3', 'Research / Models', 'C3-research-models.md'],
      ['C4', 'Agents / Open Source', 'C4-agents-open-source.md'],
      ['C5', 'Infrastructure / Industry', 'C5-infrastructure-industry.md'],
      ['C6', 'Applications / Governance', 'C6-applications-governance.md'],
      ['C7', 'China–Global comparison', 'C7-china-global.md'],
      ['C8', 'Synthesis / Judgment revision', 'C8-synthesis.md']
    ]
  }
};

const cfg = CONFIG[mode];
const el = id => document.getElementById(id);
const API_BASE = `https://api.github.com/repos/${OWNER}`;
const FALLBACK_REVISIONS = Object.freeze({
  'china-agentic-observatory': '8a510e0421fa3715f2ef067b439828d4c95090ca',
  'agentic-frontier-observatory': '288eb16c213a2925c21c28b864820a3c1f225819'
});
const rawBase = (r, ref) => `https://raw.githubusercontent.com/${OWNER}/${r}/${ref}/`;
const githubFile = (r, path, ref = 'main') => `https://github.com/${OWNER}/${r}/blob/${ref}/${path}`;
const githubRepo = r => `https://github.com/${OWNER}/${r}`;
const githubCommit = (r, sha) => `https://github.com/${OWNER}/${r}/commit/${sha}`;

const HEAD_RECHECK_MIN_MS = 15 * 60 * 1000;
let pinnedPrimaryHead = null;
let pinnedTwinHead = null;
let twinProjectionAvailable = false;
let projectionReadAt = null;
let lastHeadCheckAt = 0;
let headCheckInFlight = false;

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
}

function plainMarkdown(value = '') {
  return value
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`>#]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sourceExcerpt(value = '', max = 1500) {
  const paragraphs = value.split(/\n\s*\n/).map(p => plainMarkdown(p)).filter(Boolean).slice(0, 4);
  let text = paragraphs.join('\n\n');
  if (text.length > max) text = `${text.slice(0, max).trim()}…`;
  return text.split(/\n\n/).map(p => `<p>${escapeHtml(p)}</p>`).join('');
}

async function fetchHead(r) {
  const response = await fetch(`${API_BASE}/${r}/branches/main`, {
    cache: 'no-store',
    headers: {Accept: 'application/vnd.github+json'}
  });
  if (!response.ok) throw new Error(`${r} main HEAD: HTTP ${response.status}`);
  const data = await response.json();
  const sha = data?.commit?.sha || '';
  if (!/^[0-9a-f]{40}$/i.test(sha)) throw new Error(`${r} main HEAD: invalid SHA`);
  return {sha, short: sha.slice(0, 7), htmlUrl: data?.commit?.html_url || githubCommit(r, sha), source: 'api'};
}

function fallbackRevision(r, reason) {
  const sha = FALLBACK_REVISIONS[r] || '';
  if (!/^[0-9a-f]{40}$/i.test(sha)) throw reason;
  console.warn(`${r} main HEAD unavailable; using the last verified fallback snapshot.`, reason);
  return {sha, short: sha.slice(0, 7), htmlUrl: githubCommit(r, sha), source: 'fallback'};
}

async function resolveRevision(r) {
  try {
    return await fetchHead(r);
  } catch (error) {
    return fallbackRevision(r, error);
  }
}

class HttpFetchError extends Error {
  constructor(path, ref, status) {
    super(`${path}@${String(ref).slice(0, 7)}: HTTP ${status}`);
    this.name = 'HttpFetchError';
    this.status = status;
  }
}

async function fetchText(r, path, ref) {
  if (!ref) throw new Error(`${path}: missing pinned revision`);
  const response = await fetch(`${rawBase(r, ref)}${path}`, {cache: 'no-store'});
  if (!response.ok) throw new HttpFetchError(path, ref, response.status);
  return response.text();
}

function shanghaiDateParts() {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date());
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return {year:Number(map.year), month:Number(map.month), day:Number(map.day)};
}

function monthCandidates(count = 4) {
  const d = shanghaiDateParts();
  const out = [];
  let y = d.year, m = d.month;
  for (let i=0; i<count; i++) {
    out.push({year:y, month:m});
    m -= 1;
    if (m < 1) { m = 12; y -= 1; }
  }
  return out;
}

function dailyIndexDates(markdown) {
  const dates = [];
  // Canonical local Daily links may appear in tables or bullet checkpoints.
  // A prose date, pack directory or external URL is not a Daily file.
  for (const match of markdown.matchAll(/\[[^\]]*\]\((?:\.\/)?(\d{4}-\d{2}-\d{2})\.md(?:#[^)]*)?\)/g)) {
    const date = match[1];
    const parsed = new Date(`${date}T00:00:00Z`);
    if (!Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date) dates.push(date);
  }
  return [...new Set(dates)].sort();
}

function isRecognizedDailyIndex(markdown, year, month, mm) {
  const heading = markdown.match(/^#\s+([^\r\n]+)$/m)?.[1]?.trim() || '';
  const monthName = new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-US', {month:'long', timeZone:'UTC'});
  const expected = new RegExp(`^(?:${year}-${mm}(?:[ \t]+(?:Global|China))?|${monthName}[ \t]+${year})[ \t]+Daily Index(?:[ \t]|$)`, 'i');
  return expected.test(heading);
}

async function latestDailyContext(r, ref) {
  for (const {year, month} of monthCandidates()) {
    const mm = String(month).padStart(2, '0');
    const indexPath = `reports/daily/${year}/${mm}/README.md`;
    let index;
    try {
      index = await fetchText(r, indexPath, ref);
    } catch (error) {
      // A transport failure is not evidence that the newest index is absent.
      if (error instanceof HttpFetchError && error.status === 404) continue;
      throw error;
    }
    // Only canonical local Daily links count; prose dates are not Daily records.
    const unique = dailyIndexDates(index);
    if (!unique.length) {
      // A successfully read, recognizable empty month is distinct from arbitrary content.
      if (isRecognizedDailyIndex(index, year, month, mm)) continue;
      throw new Error(`${indexPath}: unrecognized or malformed Daily index`);
    }
    if (unique.some(date => !date.startsWith(`${year}-${mm}-`))) {
      throw new Error(`${indexPath}: Daily link outside its owning month`);
    }
    const latest = unique.at(-1);
    return {year, month:mm, latest, dates:unique, index, indexPath};
  }
  throw new Error('No canonical Daily rows could be read from the current monthly indexes.');
}


function isoWeekInfo(dateString) {
  const d = new Date(`${dateString}T00:00:00Z`);
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const isoYear = d.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return {year: isoYear, week};
}

function section(markdown, headingPrefix) {
  const lines = markdown.split('\n');
  const start = lines.findIndex(line => line.trim().startsWith(headingPrefix));
  if (start < 0) return '';
  const level = (lines[start].match(/^#+/) || ['##'])[0].length;
  const end = lines.findIndex((line, i) => i > start && new RegExp(`^#{1,${level}}\\s`).test(line));
  return lines.slice(start + 1, end < 0 ? lines.length : end).join('\n').trim();
}

function firstHeading(markdown) {
  const line = markdown.split('\n').find(l => /^#\s+/.test(l));
  return line ? plainMarkdown(line.replace(/^#\s+/, '')) : 'Untitled source';
}

function parseMarkdownTable(markdown) {
  const rows = markdown.split('\n').filter(line => /^\s*\|.*\|\s*$/.test(line));
  if (rows.length < 2) return {headers:[], rows:[]};
  const cells = line => line.trim().slice(1, -1).split('|').map(x => plainMarkdown(x.trim()));
  const headers = cells(rows[0]);
  const data = rows.slice(1).filter(line => !/^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(line)).map(cells).filter(r => r.length === headers.length);
  return {headers, rows:data};
}

function parseWeeklyState(markdown) {
  const lines = markdown.split(/\r?\n/);
  const title = lines.find(line => /^#\s+\d{4}-W\d{2}\b/i.test(line)) || '';
  // A settled week can still have OPEN research hypotheses.
  if (/^#\s+\d{4}-W\d{2}(?:\s+\w+)?\s+[—–-]\s+Final settlement\b/i.test(title)) return 'FINAL';
  const explicitTitle = title.match(/\/\s*(WEEK_IN_PROGRESS|IN_PROGRESS|FINAL|OPEN|PARTIAL|PROVISIONAL|CLOSED)\s*$/i);
  if (explicitTitle) return explicitTitle[1].toUpperCase();
  for (const line of lines) {
    const text = line.replace(/^#+\s*/, '').replace(/[*`]/g, '');
    const match = text.match(/(?:Weekly(?:\s+state)?|W\d{2}|状态|State)\s*[:：/—–-]?\s*(WEEK_IN_PROGRESS|IN_PROGRESS|FINAL|OPEN|PARTIAL|PROVISIONAL|CLOSED)\b/i);
    if (match) return match[1].toUpperCase();
  }
  return 'UNVERIFIED';
}

function parseMonthlyState(markdown) {
  for (const line of markdown.split(/\r?\n/)) {
    const text = line.replace(/[*`]/g, '');
    const canonicalHeading = text.match(/^##\s+(?:Coverage and Closure State|\d{4}-\d{2}-\d{2}｜[A-Za-z]+ calendar\/delivery settlement)\s*\/\s*(CLOSED_WITH_GAPS|CLOSED|FINAL|OPEN|PARTIAL|PROVISIONAL|MONTH_OPEN)\s*$/i);
    if (canonicalHeading) return canonicalHeading[1].toUpperCase();
    if (!/Monthly|月度/i.test(text)) continue;
    const recorded = text.match(/(?:\/|[:：])\s*(CLOSED_WITH_GAPS|CLOSED|FINAL|OPEN|PARTIAL|PROVISIONAL|MONTH_OPEN)\b/i);
    if (recorded) return recorded[1].toUpperCase();
  }
  const match = markdown.match(/\*\*Monthly state[^*]*\*\*\s*[:：]\s*\*\*([^*]+)\*\*/i) || markdown.match(/Monthly state[^\n]*[:：]\s*([A-Z_-]+)/i);
  return match ? plainMarkdown(match[1]) : 'UNVERIFIED';
}

function parseRegistryCutoff(markdown) {
  const match = markdown.match(/Updated through:\s*\*\*([^*]+)\*\*/i) || markdown.match(/Updated through:\s*([^\n]+)/i);
  return match ? plainMarkdown(match[1]) : 'UNVERIFIED';
}

function parseHypotheses(markdown) {
  const lines = markdown.split(/\r?\n/);
  const known = /^(STRENGTHENED BUT OPEN|STRENGTHENED|REFUTED|DURABLE|CLOSED|OPEN)$/i;
  const canonical = new Map();
  let table = null;
  for (const line of lines) {
    if (!/^\s*\|.*\|\s*$/.test(line)) {
      table = null;
      continue;
    }
    const cells = line.trim().slice(1, -1).split('|').map(x => plainMarkdown(x.trim()));
    if (/^(Hypothesis|W\d{2} identity)$/i.test(cells[0])) {
      const state = cells.findIndex(cell => /^(Final disposition|Status)$/i.test(cell));
      const title = cells.findIndex(cell => /^(Evidence\/gap carried|Inherited question)$/i.test(cell));
      table = state > 0 ? {state, title} : null;
      continue;
    }
    if (!table || !/^H\d{2}-\d+$/.test(cells[0]) || !cells[table.state]) continue;
    const id = cells[0];
    const rawStatus = cells[table.state];
    canonical.set(id, {id, title:cells[table.title] || '', status:known.test(rawStatus) ? rawStatus.toUpperCase() : 'UNVERIFIED'});
  }
  if (canonical.size) return [...canonical.values()];

  const legacy = new Map();
  for (const line of lines) {
    const entry = line.trim().match(/^(###\s+|-\s+)(H\d{2}-\d+)(?=$|\s)(.*)/);
    if (!entry) continue;
    const [, tag, id, body] = entry;
    const text = plainMarkdown(body);
    const prefix = text.match(/^(STRENGTHENED BUT OPEN|STRENGTHENED|REFUTED|DURABLE|CLOSED|OPEN)\s*[:：/—–-]\s*/i);
    const tail = text.match(/\s+[—–-]\s+(STRENGTHENED BUT OPEN|STRENGTHENED|REFUTED|DURABLE|CLOSED|OPEN)$/i);
    if (tag.startsWith('-') && !prefix && !tail) continue; // Don't turn summary prose into hypotheses.
    const status = (prefix?.[1] || tail?.[1] || 'UNVERIFIED').toUpperCase();
    const title = (prefix ? text.slice(prefix[0].length) : tail ? text.slice(0, tail.index) : text).replace(/^[\s/:：—–-]+/, '');
    if (!legacy.has(id) || status !== 'UNVERIFIED') legacy.set(id, {id, title, status});
  }
  return [...legacy.values()];
}

function statusClass(status = '') {
  const s = status.toUpperCase();
  if (s.includes('REFUT')) return 'refuted';
  if (s.includes('CLOSED') || s.includes('DURABLE')) return 'closed';
  if (s.includes('OPEN') || s.includes('STRENGTH')) return 'open';
  return 'unknown';
}

function isoWeekLabel(date) {
  const {year, week} = isoWeekInfo(date);
  return `${year}-W${String(week).padStart(2, '0')}`;
}

// A monthly path is only a navigation target after the pinned source read succeeds.
function monthlySourceLink(r, context) {
  if (!context.monthlyMd || !context.monthlyPath || !context.revision?.sha) return '';
  return ` <a class="source-link" href="${escapeHtml(githubFile(r, context.monthlyPath, context.revision.sha))}">Open monthly source ↗</a>`;
}

function renderStatus(context) {
  const cells = [
    ['Latest Daily', context.daily.latest, [dailyRecordedState(context.dailyMd), observationCutoff(context.dailyMd) || 'Asia/Shanghai observation'].filter(Boolean).join(' · '), context.revision?.sha && context.dailyPath ? ` <a class="source-link" href="${escapeHtml(githubFile(repo, context.dailyPath, context.revision.sha))}">Open Daily ↗</a>` : ''],
    ['Canonical Weekly', context.weeklyState, context.weeklyLabel, context.weeklyMd && context.revision?.sha ? ` <a class="source-link" href="${escapeHtml(githubFile(repo, context.weeklyPath, context.revision.sha))}">Open Weekly ↗</a>` : ''],
    ['Monthly', context.monthlyState, context.monthlyLabel, monthlySourceLink(repo, context)],
    ['Source Registry', context.registryCutoff, 'scoped registry checkpoint'],
    ['Snapshot', `${context.revision.source === 'fallback' ? 'fallback' : 'main'}@${context.revision.short}`, context.revision.source === 'fallback' ? 'last verified pinned snapshot' : 'all canonical reads pinned', ` <a class="source-link" href="${escapeHtml(githubCommit(repo, context.revision.sha))}">Inspect revision ↗</a>`]
  ];
  el('status-grid').innerHTML = cells.map(([label, value, sub, link = '']) => `<div class="status-cell"><div class="status-label">${escapeHtml(label)}</div><div class="status-value">${escapeHtml(value)}</div><div class="status-sub">${escapeHtml(sub)}${link}</div></div>`).join('');
}

function renderEvidenceLegend() {
  el('evidence-legend').innerHTML = cfg.evidence.map(([label, kind]) => `<span class="evidence-chip ${kind}">${escapeHtml(label)}</span>`).join('');
}

// Read-only date navigator. The owning report, never today's calendar, determines state.
function dailyRecordedState(markdown = '') {
  const row = markdown.match(/^\s*(?:\*\*)?Status(?:\*\*)?\s*[:：]\s*([^\r\n]+)/im)?.[1] || '';
  const tokens = row.match(/\b(?:PARTIAL_DAY|NOT_DUE|UNAVAILABLE|BLOCKED)\b/g);
  return tokens ? [...new Set(tokens)].join(' / ') : '';
}

function observationCutoff(markdown = '') {
  return markdown.match(/^\s*(?:\*\*)?Observation cutoff(?:\*\*)?\s*[:：]\s*([^\r\n]+)/im)?.[1]?.replace(/\*\*/g, '').trim() || '';
}

function owningWeekCalendar(ctx) {
  const selected = new Date(ctx.daily.latest + 'T00:00:00Z');
  const weekday = selected.getUTCDay() || 7;
  selected.setUTCDate(selected.getUTCDate() - weekday + 1);
  const weekDates = Array.from({length:7}, (_, i) => {
    const d = new Date(selected);
    d.setUTCDate(d.getUTCDate() + i);
    return d.toISOString().slice(0, 10);
  });
  const linked = new Set(ctx.daily.dates || []);
  const weekly = ctx.weeklyMd || '';
  for (const match of weekly.matchAll(/\[[^\]\n]*\]\(\.\.\/\.\.\/daily\/(\d{4})\/(\d{2})\/(\d{4}-\d{2}-\d{2})\.md(?:#[^)]*)?\)/g)) {
    if (match[3].startsWith(match[1] + '-' + match[2] + '-')) linked.add(match[3]);
  }
  // Only the first explicit retained-coverage field describes the current checkpoint.
  const coverage = weekly.match(/^\s*(?:\*\*)?Retained date coverage(?:\*\*)?\s*:\s*([^\r\n]+)/im)?.[1]?.trim() || '';
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const explicit = new Map();
  for (const match of coverage.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s*(\d{1,2})(?:\s*[–—-]\s*(\d{1,2}))?\s+(NOT_DUE|PARTIAL_DAY)\b/g)) {
    const month = months.indexOf(match[1]) + 1;
    const start = Number(match[2]), end = Number(match[3] || match[2]);
    for (const date of weekDates) {
      const [, m, d] = date.split('-').map(Number);
      if (m === month && d >= start && d <= end) explicit.set(date, match[4]);
    }
  }
  // A retained date/facet row has its own explicit original status. Ignore unrelated tables.
  let dateTable = null;
  for (const line of weekly.split(/\r?\n/)) {
    if (!/^\s*\|.*\|\s*$/.test(line)) { dateTable = null; continue; }
    const cells = line.trim().slice(1,-1).split('|').map(cell => cell.trim());
    if (/^Date and facets$/i.test(cells[0])) {
      const stateIndex = cells.findIndex(cell => /^Status$/i.test(cell));
      dateTable = stateIndex > 0 ? {stateIndex, width:cells.length} : null;
      continue;
    }
    if (!dateTable || cells.length !== dateTable.width) continue;
    const dateLink = cells[0].match(/\[(\d{4}-\d{2}-\d{2})\]\(\.\.\/\.\.\/daily\/(\d{4})\/(\d{2})\/\1\.md\)/);
    const date = dateLink?.[1]?.startsWith(dateLink[2] + '-' + dateLink[3] + '-') ? dateLink[1] : '';
    const state = cells[dateTable.stateIndex].replace(/[*`]/g, '').trim();
    if (date && weekDates.includes(date) && !explicit.has(date) && /^(PARTIAL_DAY|NOT_DUE|UNAVAILABLE|BLOCKED)$/.test(state)) explicit.set(date, state);
  }
  const latestState = dailyRecordedState(ctx.dailyMd || '');
  if (latestState) explicit.set(ctx.daily.latest, latestState);
  return {
    coverage,
    days: weekDates.map(date => ({
      date,
      linked: linked.has(date),
      current: date === ctx.daily.latest,
      // A date link is navigation evidence, not a completion or maturity state.
      state: explicit.get(date) || ''
    }))
  };
}

function renderTimeline(ctx) {
  const dates = ctx.daily.dates.slice(-14);
  const ref = ctx.revision.sha;
  const dailyUrl = date => {
    const [y,m] = date.split('-');
    return githubFile(repo, `reports/daily/${y}/${m}/${date}.md`, ref);
  };
  const calendar = owningWeekCalendar(ctx);
  const weekNode = el('week-calendar');
  if (weekNode) {
    weekNode.innerHTML = calendar.days.map(day => {
      const content = `<span class="calendar-date">${day.date}</span><span class="calendar-state">${escapeHtml(day.state || (day.linked ? 'Indexed source' : 'No linked record'))}</span>`;
      return `<li class="${day.current ? 'current-day ' : ''}${day.state.includes('NOT_DUE') ? 'not-due' : ''}">${day.linked ? `<a href="${dailyUrl(day.date)}"${day.current ? ' aria-current="date"' : ''}>${content}</a>` : `<div>${content}</div>`}</li>`;
    }).join('');
    el('week-coverage').textContent = calendar.coverage || 'No explicit retained-date coverage field was parsed from the owning Weekly.';
  }
  el('timeline-list').innerHTML = dates.map(date => `<li><a href="${dailyUrl(date)}"${date === ctx.daily.latest ? ' aria-current="date"' : ''}><span class="timeline-date">${date}</span><span class="timeline-week">${isoWeekLabel(date)}</span></a></li>`).join('');
}

function renderHypotheses(hypotheses) {
  el('hypothesis-list').innerHTML = hypotheses.length ? hypotheses.map(h => `<article class="hypothesis"><span class="status-chip ${statusClass(h.status)}">${escapeHtml(h.status)}</span><div><h3>${escapeHtml(h.id)} · ${escapeHtml(h.title)}</h3><p>Weekly hypothesis state projected from the canonical Weekly.</p></div></article>`).join('') : '<p class="empty-note">No explicit hypothesis records were parsed from the current Weekly.</p>';
}

function workstreamDetail(card) {
  const label = card.available ? 'LATEST PACK' : 'UNAVAILABLE';
  return `<div class="workstream-top"><span class="workstream-id">${card.id}</span><span class="status-chip ${card.available ? 'open' : 'unknown'}">${label}</span></div><h3>${escapeHtml(card.title)}</h3>${card.available ? `<div class="source-excerpt">${sourceExcerpt(card.body, 600)}</div>` : '<p>Latest pack source could not be read. No finding is inferred.</p>'}<a class="source-link" href="${card.url}">${card.available ? 'Open ' + card.id + ' source' : 'Inspect expected source'} ↗</a>`;
}

async function renderWorkstreams(daily, revision) {
  const pathBase = `reports/daily/${daily.year}/${daily.month}/${daily.latest}`;
  const cards = await Promise.all(cfg.workstreams.map(async ([id, label, filename]) => {
    const path = `${pathBase}/${filename}`;
    const url = githubFile(repo, path, revision.sha);
    try {
      const md = await fetchText(repo, path, revision.sha);
      const title = firstHeading(md).replace(new RegExp(`^${id}\\s*[—–:-]?\\s*`, 'i'), '') || label;
      const body = section(md, '## 0') || md.split('\n').slice(1).join('\n');
      return {id, label, title, body, url, available:true};
    } catch (error) {
      return {id, label, title:label, body:'', url, available:false};
    }
  }));
  const node = el('workstream-grid');
  node.innerHTML = `<nav class="workstream-selector" aria-label="Select a workstream">${cards.map((card,i) => `<button type="button" data-workstream="${card.id}" aria-pressed="${i === 0}" aria-controls="workstream-detail"><span class="workstream-id">${card.id}</span><span>${escapeHtml(card.label)}</span><span class="workstream-availability">${card.available ? 'SOURCE' : 'UNAVAILABLE'}</span></button>`).join('')}</nav><article id="workstream-detail" class="workstream-detail" aria-live="polite">${workstreamDetail(cards[0])}</article>`;
  const selectors = node.querySelectorAll('[data-workstream]');
  selectors.forEach(button => button.addEventListener('click', () => {
    const card = cards.find(item => item.id === button.dataset.workstream);
    if (!card) return;
    selectors.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    el('workstream-detail').innerHTML = workstreamDetail(card);
  }));
}

function renderWatchlist(markdown) {
  const node = el('watchlist-table-wrap');
  if (typeof markdown !== 'string') {
    node.innerHTML = '<p class="error-note">UNAVAILABLE — Watchlist source could not be read. No state is inferred.</p>';
    return;
  }
  const table = parseMarkdownTable(markdown);
  const statusIndex = table.headers.findIndex(header => /^Status$/i.test(header));
  if (statusIndex < 0) {
    node.innerHTML = '<p class="error-note">UNAVAILABLE — Watchlist status column could not be parsed.</p>';
    return;
  }
  const rows = table.rows.filter(row => {
    const status = row[statusIndex];
    return !/(?:^|[\s/])CLOSED(?=$|[\s/])/i.test(status)
      && /(?:^|[\s/])(?:OPEN|STRENGTHENED)(?=$|[\s/])/i.test(status);
  }).slice(0, 12);
  const headers = table.headers.slice(0, 4);
  if (!rows.length) { node.innerHTML = '<p class="empty-note">No open watchlist table rows were parsed.</p>'; return; }
  el('watchlist-table-wrap').innerHTML = `<table><thead><tr>${headers.map(h=>`<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.slice(0,4).map(cell=>`<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function registryModel(markdown) {
  const table = parseMarkdownTable(markdown);
  const urlIndex = table.headers.findIndex(h => /URL/i.test(h));
  return {headers: table.headers, rows: table.rows, urlIndex};
}

function renderRegistry(model, query = '') {
  const q = query.trim().toLowerCase();
  const rows = model.rows.filter(r => !q || r.join(' ').toLowerCase().includes(q));
  const displayRows = rows.slice(0, 40);
  if (!model.headers.length) { el('source-table-wrap').innerHTML = '<p class="empty-note">Source Registry table could not be parsed.</p>'; return; }
  el('source-table-wrap').innerHTML = `<table><thead><tr>${model.headers.map(h=>`<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${displayRows.map(row=>`<tr>${row.map((cell,i)=>{const safe=escapeHtml(cell); if(i===model.urlIndex && /^https:\/\//i.test(cell)) return `<td><a class="source-link" href="${safe}" target="_blank" rel="noopener noreferrer">Primary source ↗</a></td>`; return `<td>${safe}</td>`;}).join('')}</tr>`).join('')}</tbody></table>${rows.length>40?`<p class="empty-note">Showing 40 of ${rows.length} matching registry rows. Refine the filter to narrow the projection.</p>`:''}`;
}

async function buildContext(r, revision) {
  const daily = await latestDailyContext(r, revision.sha);
  const [y,m] = daily.latest.split('-');
  const dailyPath = `reports/daily/${y}/${m}/${daily.latest}.md`;
  const weeklyInfo = isoWeekInfo(daily.latest);
  const weeklyLabel = `${weeklyInfo.year}-W${String(weeklyInfo.week).padStart(2,'0')}`;
  const weeklyPath = `reports/weekly/${weeklyInfo.year}/${weeklyLabel}.md`;
  const monthlyLabel = `${y}-${m}`;
  const monthlyPath = `reports/monthly/${y}/${monthlyLabel}.md`;
  const [dailyMd, weeklyMd, monthlyMd, registryMd, watchlistMd] = await Promise.all([
    fetchText(r, dailyPath, revision.sha),
    fetchText(r, weeklyPath, revision.sha).catch(()=>''),
    fetchText(r, monthlyPath, revision.sha).catch(()=>''),
    fetchText(r, 'SOURCE_REGISTRY.md', revision.sha),
    fetchText(r, 'watchlist/ACTIVE.md', revision.sha).catch(()=> null)
  ]);
  return {
    daily, dailyPath, dailyMd,
    weeklyPath, weeklyMd, weeklyLabel, weeklyState: weeklyMd ? parseWeeklyState(weeklyMd) : 'UNAVAILABLE',
    monthlyPath, monthlyMd, monthlyLabel, monthlyState: monthlyMd ? parseMonthlyState(monthlyMd) : 'UNAVAILABLE',
    registryMd, registryCutoff: parseRegistryCutoff(registryMd),
    watchlistMd,
    revision
  };
}

function renderTwin(primary, twin, twinMode) {
  const cards = [
    [cfg.label, repo, primary, true],
    [CONFIG[twinMode].label, twinRepo, twin, false]
  ];
  el('twin-grid').innerHTML = cards.map(([label, r, context, isPrimary]) => {
    const snapshotLink = context?.revision
      ? `<a class="source-link" href="${githubCommit(r, context.revision.sha)}">${context.revision.source === 'fallback' ? 'fallback' : 'main'}@${escapeHtml(context.revision.short)} ↗</a>`
      : '<span class="status-chip unknown">UNAVAILABLE</span>';
    const destination = isPrimary ? githubRepo(r) : (twinHomepage || githubRepo(r));
    const destinationLabel = isPrimary ? 'Open repository ↗' : 'Open companion observatory ↗';
    const metrics = context
      ? `<div class="twin-metric"><dt>Latest Daily</dt><dd>${escapeHtml(context.daily.latest)}</dd></div><div class="twin-metric"><dt>Weekly</dt><dd>${escapeHtml(context.weeklyLabel)} · ${escapeHtml(context.weeklyState)}</dd></div><div class="twin-metric"><dt>Monthly</dt><dd>${escapeHtml(context.monthlyLabel)} · ${escapeHtml(context.monthlyState)}${monthlySourceLink(r, context)}</dd></div><div class="twin-metric"><dt>Scoped registry checkpoint</dt><dd>${escapeHtml(context.registryCutoff)}</dd></div>`
      : '<div class="twin-metric"><dt>Projection</dt><dd>UNAVAILABLE</dd></div>';
    return `<article class="twin-card"><div class="panel-heading"><p class="panel-kicker">${escapeHtml(label)}</p>${snapshotLink}</div><dl class="twin-metrics">${metrics}</dl><a class="source-link" href="${escapeHtml(destination)}">${destinationLabel}</a></article>`;
  }).join('');
}


function renderLoadStatus(newer = null) {
  if (!pinnedPrimaryHead || !projectionReadAt) return;
  const node = el('load-status');
  node.classList.toggle('is-newer', Boolean(newer));
  const readAt = new Intl.DateTimeFormat(undefined, {dateStyle:'medium', timeStyle:'short'}).format(projectionReadAt);
  const primaryLabel = pinnedPrimaryHead.source === 'fallback' ? 'fallback' : 'main';
  const primary = `<a href="${githubCommit(repo, pinnedPrimaryHead.sha)}">${primaryLabel}@${escapeHtml(pinnedPrimaryHead.short)}</a>`;
  const twin = twinProjectionAvailable && pinnedTwinHead
    ? `<a href="${githubCommit(twinRepo, pinnedTwinHead.sha)}">${pinnedTwinHead.source === 'fallback' ? 'twin fallback' : 'twin'}@${escapeHtml(pinnedTwinHead.short)}</a>`
    : 'twin projection unavailable';
  let html = `Pinned snapshot · ${primary} · ${twin} · read ${escapeHtml(readAt)}`;
  if (newer) {
    const advanced = [];
    if (newer.primary && newer.primary.sha !== pinnedPrimaryHead.sha) advanced.push(`${cfg.short} main@${newer.primary.short}`);
    if (newer.twin && (!pinnedTwinHead || newer.twin.sha !== pinnedTwinHead.sha)) advanced.push(`${CONFIG[mode === 'global' ? 'china' : 'global'].short} twin@${newer.twin.short}`);
    if (advanced.length) {
      html += ` · newer merged state available: ${escapeHtml(advanced.join(' + '))} <button type="button" id="refresh-projection">Reload projection ↻</button>`;
    }
  }
  node.innerHTML = html;
  el('refresh-projection')?.addEventListener('click', () => window.location.reload());
}


async function checkForNewerHeads() {
  const now = Date.now();
  if (headCheckInFlight || now - lastHeadCheckAt < HEAD_RECHECK_MIN_MS) return;
  headCheckInFlight = true;
  lastHeadCheckAt = now;
  try {
    const [primaryResult, twinResult] = await Promise.allSettled([fetchHead(repo), fetchHead(twinRepo)]);
    const primary = primaryResult.status === 'fulfilled' ? primaryResult.value : null;
    const twin = twinResult.status === 'fulfilled' ? twinResult.value : null;
    if (primaryResult.status === 'rejected') console.warn('Primary HEAD recheck unavailable.', primaryResult.reason);
    if (twinResult.status === 'rejected') console.warn('Twin HEAD recheck unavailable.', twinResult.reason);
    const primaryChanged = Boolean(primary && primary.sha !== pinnedPrimaryHead?.sha);
    const twinChanged = Boolean(twin && (!pinnedTwinHead || twin.sha !== pinnedTwinHead.sha));
    if (primaryChanged || twinChanged) renderLoadStatus({primary, twin});
  } finally {
    headCheckInFlight = false;
  }
}


function installHeadRecheck() {
  const maybeCheck = () => {
    if (document.visibilityState === 'visible') checkForNewerHeads();
  };
  document.addEventListener('visibilitychange', maybeCheck);
  window.addEventListener('focus', maybeCheck);
}

async function init() {
  renderEvidenceLegend();
  try {
    const twinMode = mode === 'global' ? 'china' : 'global';
    const [primaryHeadResult, twinHeadResult] = await Promise.allSettled([resolveRevision(repo), resolveRevision(twinRepo)]);
    if (primaryHeadResult.status !== 'fulfilled') throw primaryHeadResult.reason;

    const primaryRevision = primaryHeadResult.value;
    const twinRevision = twinHeadResult.status === 'fulfilled' ? twinHeadResult.value : null;
    pinnedPrimaryHead = primaryRevision;
    pinnedTwinHead = twinRevision;
    if (twinHeadResult.status === 'rejected') console.warn('Twin HEAD unavailable; continuing with the primary observatory.', twinHeadResult.reason);
    lastHeadCheckAt = Date.now();

    const [ctxResult, twinCtxResult] = await Promise.allSettled([
      buildContext(repo, primaryRevision),
      twinRevision ? buildContext(twinRepo, twinRevision) : Promise.resolve(null)
    ]);
    if (ctxResult.status !== 'fulfilled') throw ctxResult.reason;

    const ctx = ctxResult.value;
    const twinCtx = twinCtxResult.status === 'fulfilled' ? twinCtxResult.value : null;
    twinProjectionAvailable = Boolean(twinCtx);
    if (twinCtxResult.status === 'rejected') console.warn('Twin projection unavailable; primary projection remains valid.', twinCtxResult.reason);
    projectionReadAt = new Date();

    renderStatus(ctx);
    el('latest-title').textContent = firstHeading(ctx.dailyMd);
    el('latest-judgment').innerHTML = sourceExcerpt(section(ctx.dailyMd, '## 0'), 2000);
    el('latest-daily-link').href = githubFile(repo, ctx.dailyPath, ctx.revision.sha);
    el('weekly-link').href = githubFile(repo, ctx.weeklyPath, ctx.revision.sha);
    el('watchlist-link').href = githubFile(repo, 'watchlist/ACTIVE.md', ctx.revision.sha);
    el('registry-link').href = githubFile(repo, 'SOURCE_REGISTRY.md', ctx.revision.sha);
    renderTimeline(ctx);
    renderHypotheses(parseHypotheses(ctx.weeklyMd));
    await renderWorkstreams(ctx.daily, ctx.revision);
    renderWatchlist(ctx.watchlistMd);
    const registry = registryModel(ctx.registryMd);
    renderRegistry(registry);
    el('source-search').addEventListener('input', event => renderRegistry(registry, event.target.value));
    renderTwin(ctx, twinCtx, twinMode);
    renderLoadStatus();
    installHeadRecheck();
  } catch (error) {
    console.error(error);
    const revision = pinnedPrimaryHead;
    const ref = revision?.sha || 'main';
    const snapshot = revision
      ? `<a href="${githubCommit(repo, ref)}">${revision.source === 'fallback' ? 'fallback' : 'main'}@${escapeHtml(revision.short)} ↗</a>`
      : `<a href="${githubRepo(repo)}">Repository (unverified revision) ↗</a>`;
    const archive = name => `${githubRepo(repo)}/tree/${ref}/reports/${name}`;
    const status = el('load-status');
    status.innerHTML = `Primary projection unavailable · ${snapshot} <button type="button" id="refresh-projection">Retry projection ↻</button>`;
    el('refresh-projection').addEventListener('click', () => window.location.reload());
    el('status-grid').innerHTML = `<div class="status-cell"><div class="status-label">State</div><div class="status-value">UNAVAILABLE</div><div class="status-sub">The primary repository snapshot could not be read; no state is inferred.</div></div>`;
    el('latest-title').textContent = 'Current projection unavailable';
    el('latest-judgment').innerHTML = `<p class="error-note">No coherent primary projection was loaded. Browse the ${revision ? 'pinned' : 'live, unverified'} repository sources directly or retry. <a class="source-link" href="${githubFile(repo, 'SOURCE_REGISTRY.md', ref)}">Source Registry ↗</a></p>`;
    el('latest-daily-link').href = archive('daily');
    el('latest-daily-link').textContent = 'Daily archive ↗';
    el('weekly-link').href = archive('weekly');
    el('weekly-link').textContent = 'Weekly archive ↗';
    el('watchlist-link').href = githubFile(repo, 'watchlist/ACTIVE.md', ref);
    el('registry-link').href = githubFile(repo, 'SOURCE_REGISTRY.md', ref);
    if (!revision) el('registry-link').textContent = 'Open Registry (live, unverified) ↗';
    el('source-search').disabled = true;
    el('timeline-list').innerHTML = '<li class="empty-note">UNAVAILABLE</li>';
    el('week-calendar').innerHTML = '<li class="empty-note">UNAVAILABLE</li>';
    el('week-coverage').textContent = 'Owning Weekly projection unavailable.';
    for (const id of ['hypothesis-list', 'workstream-grid', 'watchlist-table-wrap', 'source-table-wrap']) {
      el(id).innerHTML = '<p class="empty-note">UNAVAILABLE</p>';
    }
    renderTwin(null, null, mode === 'global' ? 'china' : 'global');
  }
}


init();
