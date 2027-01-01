// Bounded validation of explicitly linked canonical research objects.
// This checks local documentary relations, not research validity or live sources.
const path = require('node:path').posix;
const { execFileSync } = require('node:child_process');

const dailyPath = /^reports\/daily\/(\d{4})\/(\d{2})\/(\d{4}-\d{2}-\d{2})(?:\.md|\/(?:README|[CF]\d+-[^/]+)\.md)$/;
const dailyIndex = /^reports\/daily\/(\d{4})\/(\d{2})\/README\.md$/;
const periodPath = /^reports\/(weekly|monthly)\/(\d{4})\/(\d{4}-(?:W\d{2}|\d{2}))\.md$/;
const periodIndex = /^reports\/(?:weekly|monthly)\/\d{4}\/README\.md$/;
const facetName = /^[CF]\d+-[^/]+\.md$/;

function dayIsValid(date) {
  const d = new Date(date + 'T00:00:00Z');
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === date;
}
function yearWeekIsValid(value) {
  const m = /^(\d{4})-W(\d{2})$/.exec(value);
  if (!m) return false;
  const dec28 = new Date(m[1] + '-12-28T00:00:00Z');
  dec28.setUTCDate(dec28.getUTCDate() + 4 - (dec28.getUTCDay() || 7));
  const start = new Date(m[1] + '-01-01T00:00:00Z');
  const max = Math.ceil(((dec28 - start) / 86400000 + 1) / 7);
  return +m[2] >= 1 && +m[2] <= max;
}
function visibleLines(markdown) {
  // Deliberately limited to ordinary Markdown prose. Fenced code, quoted
  // examples, indented code and matched inline-code spans are not navigation.
  let fence = null;
  return markdown.split(/\r?\n/).map(line => {
    if (fence) {
      const close = /^ {0,3}(\x60{3,}|~{3,})[ \t]*$/.exec(line);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      return '';
    }
    if (/^(?: {0,3}>| {4}|\t)/.test(line)) return '';
    const opening = /^ {0,3}(\x60{3,}|~{3,})/.exec(line);
    if (opening) {
      fence = opening[1];
      return '';
    }
    return line.replace(/(?<!\x60)(\x60+)[^\r\n]*?\1(?!\x60)/g, ' ');
  });
}
function plainLinks(markdown) {
  return Array.from(visibleLines(markdown).join('\n').matchAll(/(?<!\\)\[[^\]\n]*\]\(([^)\s]+)\)/g), m => m[1].split('#')[0]);
}
function leadingOwnerDate(markdown, pack) {
  const header = visibleLines(markdown).filter(line => line.trim()).slice(0, 3);
  if (pack) return header[0]?.match(/^#\s+(\d{4}-\d{2}-\d{2})\b.*\bDaily Pack\b/i)?.[1] || null;
  if (!/^#\s+/.test(header[0] || '') || !/^##\s+(?:China|Global) AI Daily Research Report\b/.test(header[1] || '')) return null;
  return header[2]?.match(/^###\s+(\d{4}-\d{2}-\d{2})\s*$/)?.[1] || null;
}
function localTarget(owner, link) {
  if (!link || /^(?:[A-Za-z][A-Za-z\d+.-]*:|\/)/.test(link) || link.includes('\\')) return null;
  return path.normalize(path.join(path.dirname(owner), link));
}
function sourceSet(markdown) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex(line => /^##\s.*Primary sources\b/i.test(line));
  if (start < 0) return null;
  const end = lines.findIndex((line, i) => i > start && /^#{1,2}\s/.test(line));
  return new Set(plainLinks(lines.slice(start + 1, end < 0 ? lines.length : end).join('\n')).filter(u => /^https?:\/\//.test(u)));
}
function field(md, label) {
  const m = md.match(new RegExp('^' + label + ':\\s*([^\\r\\n]+)', 'm'));
  return m ? m[1].trim() : null;
}

function validateChangedOwners(changed, read, exists) {
  const errors = new Set(), advisories = new Set(), inspect = new Set(), groups = new Set();
  const err = (owner, reason) => errors.add(owner + ': ' + reason);
  const note = (owner, reason) => advisories.add(owner + ': ' + reason);
  for (const name of changed) {
    const daily = dailyPath.exec(name);
    if (daily) {
      groups.add('reports/daily/' + daily[1] + '/' + daily[2] + '/' + daily[3]);
      // Recheck explicit owner references when one changed member is deleted.
      inspect.add(name);
    } else if (dailyIndex.test(name) || periodPath.test(name) || periodIndex.test(name)) {
      inspect.add(name);
    }
  }
  for (const group of groups) {
    inspect.add(group + '.md');
    inspect.add(group + '/README.md');
    // If a Daily owner changes, inspect its own declared local facets, rather
    // than assuming a fixed set of workstreams or scanning the whole archive.
    for (const owner of [group + '.md', group + '/README.md']) {
      if (!exists(owner)) continue;
      for (const link of plainLinks(read(owner))) {
        const target = localTarget(owner, link);
        if (target && path.dirname(target) === group && facetName.test(path.basename(target))) inspect.add(target);
      }
    }
  }
  for (const owner of inspect) {
    if (!exists(owner)) continue; // an unreferenced absence is not a failure
    const md = read(owner);
    const daily = dailyPath.exec(owner), index = dailyIndex.exec(owner), period = periodPath.exec(owner);
    if (daily) {
      const date = daily[3];
      if (!dayIsValid(date)) err(owner, 'invalid calendar date ' + date);
      if (!date.startsWith(daily[1] + '-' + daily[2] + '-')) err(owner, 'date path mismatch ' + date);
      const isPack = owner.endsWith('/README.md'), isIntegrated = owner.endsWith('/' + date + '.md');
      if (isPack || isIntegrated) {
        const declared = leadingOwnerDate(md, isPack);
        if (declared && declared !== date) err(owner, 'declared date ' + declared + ' does not match ' + date);
        else if (!declared) note(owner, 'unrecognized leading Daily header; declared date not checked');
      }
    }
    if (period) {
      const identity = period[3];
      const valid = period[1] === 'weekly' ? yearWeekIsValid(identity) : dayIsValid(identity + '-01');
      if (!valid || !identity.startsWith(period[2] + '-')) err(owner, 'invalid canonical period ' + identity);
      const heading = (visibleLines(md).find(line => line.trim()) || '').match(/^#\s+(\d{4}-(?:W\d{2}|\d{2}))\b/);
      if (heading && heading[1] !== identity) err(owner, 'declared owner ' + heading[1] + ' does not match ' + identity);
    }
    for (const link of plainLinks(md)) {
      const target = localTarget(owner, link);
      if (!target) continue;
      const d = dailyPath.exec(target);
      if (index && /^(?:\.\/)?\d{4}-\d{2}-\d{2}\.md$/.test(link) && d && !d[3].startsWith(index[1] + '-' + index[2] + '-')) {
        err(owner, 'explicit Daily link outside its month: ' + link);
      }
      if (d) {
        if (!dayIsValid(d[3])) err(owner, 'invalid calendar date in link: ' + link);
        if (!d[3].startsWith(d[1] + '-' + d[2] + '-')) err(owner, 'date path mismatch in link: ' + link);
      }
      const targetPeriod = periodPath.exec(target);
      if (targetPeriod && !targetPeriod[3].startsWith(targetPeriod[2] + '-')) err(owner, 'period path mismatch in link: ' + link);
      if ((d || targetPeriod || dailyIndex.test(target) || periodIndex.test(target)) && !exists(target)) {
        err(owner, 'missing local target: ' + target);
      }
    }
  }
  for (const group of groups) {
    const integrated = group + '.md', pack = group + '/README.md';
    if (!exists(integrated)) continue;
    const primary = read(integrated), primarySources = sourceSet(primary);
    for (const owner of inspect) {
      if (owner === integrated || path.dirname(owner) !== group || !exists(owner)) continue;
      const related = read(owner);
      for (const key of ['Observation cutoff', 'Status']) {
        const a = field(primary, key), b = field(related, key);
        if (a && b && a !== b) note(owner, 'metadata differs from integrated Daily: ' + key);
      }
      const secondary = sourceSet(related);
      if (primarySources && secondary) {
        for (const url of secondary) if (!primarySources.has(url)) note(owner, 'source not in explicit integrated source section: ' + url);
      }
    }
    if (exists(pack)) {
      const declared = (owner) => new Set(plainLinks(read(owner)).map(link => localTarget(owner, link))
        .filter(target => target && path.dirname(target) === group && facetName.test(path.basename(target))));
      const a = declared(integrated), b = declared(pack);
      if (a.size && b.size && (a.size !== b.size || [...a].some(name => !b.has(name)))) {
        note(integrated, 'integrated and pack explicitly list different facet links');
      }
    }
  }
  return {errors: [...errors].sort(), advisories: [...advisories].sort()};
}

function run(base) {
  if (!/^[0-9a-f]{40}$/.test(base || '')) throw new Error('Expected a full base commit SHA');
  const git = args => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 16 * 1024 * 1024});
  const changed = git(['diff', '--no-renames', '--name-only', '-z', base, 'HEAD']).split('\0').filter(Boolean);
  const tracked = new Set(git(['ls-tree', '-r', '--name-only', '-z', 'HEAD']).split('\0').filter(Boolean));
  const result = validateChangedOwners(changed, owner => git(['show', 'HEAD:' + owner]), owner => tracked.has(owner));
  for (const message of result.advisories) console.log('ADVISORY ' + message);
  for (const message of result.errors) console.error('ERROR ' + message);
  console.log('Changed-owner documentary check: ' + changed.length + ' changed paths, ' + result.errors.length + ' errors, ' + result.advisories.length + ' advisories');
  if (result.errors.length) process.exitCode = 1;
}
if (require.main === module) run(process.argv[2]);
module.exports = {validateChangedOwners};
