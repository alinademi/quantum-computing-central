// /audits/ (#617): what the page reads from docs/audits/log.json. It names no lesson id on purpose:
// the evidence check reads a test that names a lesson as that lesson's science test.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import log from '../../../docs/audits/log.json' with { type: 'json' };
import { examples, facts, factsOf, followUp, kindOf, openTickets, queuedWords, noVersionWords, readAgainRows, rows, shortDate, timeline, when, type Lesson } from '../../lib/audit-log.ts';
import { matches } from '../../lib/evidence-filter.ts';

const repo = 'https://github.com/alinademi/quantum-computing-central/';

test('Given log.json, when the page counts, then each count is the one in the data', () => {
  assert.equal(facts.lessons, readdirSync('src/content/stops').filter((f) => f.endsWith('.mdx')).length);
  assert.equal(facts.reports, log.lessons.filter((l) => existsSync(l.report)).length);
  assert.equal(facts.secondRead, log.lessons.filter((l) => l.round !== null && (l.round <= 12 || 'full_read' in l)).length);
  assert.equal(facts.changedAfterAudit, log.lessons.filter((l) => l.changed_after_audit === true).length);
  assert.equal(facts.changedSinceCheck, log.lessons.filter((l) => l.changed_since_check === true).length);
  assert.equal(facts.noVersion, log.lessons.filter((l) => l.changed_since_check === null).length);
  assert.equal(facts.rounds, Object.keys(log.rounds).length);
  assert.equal(facts.sentBack, Object.values(log.rounds).filter((r) => r.ticket_sent_back).length);
  assert.equal(facts.queued, log.lessons.filter((l) => l.round !== null && l.record === 'queued').length);
  assert.equal(log.reading_links.uses, readFileSync('docs/audits/reader-links-9.jsonl', 'utf8').trim().split('\n').length);
});

test('Given a latest check, then its kind says how far the review went', () => {
  assert.equal(kindOf({ latest_kind: 'second_read', round: 1 }), 'second');
  assert.equal(kindOf({ latest_kind: 'round_review', round: 13 }), 'lesson');
  for (const round of [16, 17, 18, 19, 20, 21, 22]) assert.equal(kindOf({ latest_kind: 'round_review', round }), 'group');
  assert.equal(kindOf({ latest_kind: 'changed_parts', round: 3 }), 'changed');
  // A round whose review nobody has read for this page must stop the build, not borrow a description.
  assert.throws(() => kindOf({ latest_kind: 'round_review', round: 14 }), /round 14/);
  assert.equal(rows.length, log.lessons.length);
});

test('Given a lesson added after the rounds, then no count says it was reviewed before it was', () => {
  const { full_read: _read, follow_up: _follow, ...first }: Lesson = log.lessons[0]; // a new lesson has no full read yet
  const added: Lesson = { ...first, round: null, record: 'queued', latest_check: null, latest_kind: null,
    checked_commit: null, changed_since_check: null, first_audit: '2027-01-05', dec22: null };
  const got = factsOf([...log.lessons, added]);
  assert.deepEqual(
    [got.lessons, got.added, got.notReviewed, got.secondRead, got.narrower, got.queued],
    [facts.lessons + 1, facts.added + 1, facts.notReviewed + 1, facts.secondRead, facts.narrower, facts.queued]);
  assert.equal(got.checks.to, '2027-01-05');
  assert.equal(kindOf(added), 'none');
  const passed = factsOf([...log.lessons, { ...added, record: 'reviewed', latest_check: '2027-01-06', latest_kind: 'lesson_review' }]);
  assert.deepEqual([passed.notReviewed, passed.narrower], [facts.notReviewed, facts.narrower + 1]);
  assert.equal(kindOf({ latest_kind: 'lesson_review', round: null }), 'lesson');
});

test('Given a lesson of rounds 13 to 22 read again in full, then it counts as read again, also after a later fix check', () => {
  const sample: Lesson = log.lessons.find((l) => l.round === 13)!;
  const { full_read: _read, follow_up: _follow, ...plain } = sample; // as before any full read
  const base: Lesson = { ...plain, latest_check: '2026-12-05', latest_kind: 'round_review' };
  const others = log.lessons.filter((l) => l.id !== sample.id);
  const before = factsOf([...others, base]);
  const read: Lesson = { ...base, record: 'reviewed', latest_check: '2027-01-06', latest_kind: 'second_read', full_read: '2027-01-06', follow_up: null };
  assert.equal(factsOf([...others, read]).secondRead, before.secondRead + 1);
  assert.equal(factsOf([...others, read]).narrower, before.narrower - 1);
  assert.equal(kindOf(read), 'second');
  assert.equal(followUp(read), null);
  const fixed: Lesson = { ...read, latest_check: '2027-01-08', latest_kind: 'changed_parts', follow_up: '2027-01-08' };
  assert.equal(factsOf([...others, fixed]).secondRead, before.secondRead + 1);
  assert.equal(kindOf(fixed), 'changed');
  assert.equal(followUp(fixed), '2027-01-08');
  // An earlier fix check stays in the timeline after the full read.
  assert.equal(followUp({ ...read, follow_up: '2026-12-08' }), '2026-12-08');
  assert.equal(followUp({ ...base, latest_kind: 'changed_parts', latest_check: '2026-12-06' }), '2026-12-06');
});

test('Given no lesson read again in full, then the timeline has no such row; given some, one row from the data', () => {
  const plain: Lesson[] = log.lessons.map((l) => { const { full_read: _read, follow_up: _follow, ...rest }: Lesson = l; return rest; });
  assert.deepEqual(readAgainRows(plain), []);
  const read = (round: number, date: string): Lesson => ({ ...plain.find((l) => l.round === round)!, full_read: date });
  const [one] = readAgainRows([read(13, '2027-01-06')]);
  assert.deepEqual([one.from, one.to, one.text], ['2027-01-06', '2027-01-06', '1 lesson of round 13 was read again in full.']);
  const many = readAgainRows([read(18, '2027-02-01'), read(1, '2027-01-06'), read(13, '2027-01-07'), read(13, '2027-01-07')]);
  assert.deepEqual(many.map((r) => [r.from, r.to, r.text]),
    [['2027-01-06', '2027-02-01', '4 lessons of rounds 1, 13 and 18 were read again in full.']]);
  assert.equal(timeline.filter((t) => t.text.endsWith('read again in full.')).length, log.lessons.some((l) => 'full_read' in l) ? 1 : 0);
});

test('Given 0, 1 or 11 lessons still queued, then the line is hidden, singular or plural', () => {
  assert.equal(queuedWords(0), null);
  assert.equal(queuedWords(1), 'For 1 lesson');
  assert.equal(queuedWords(11), 'For 11 lessons');
});

test('Given 0 or some lessons with no checked version, then the sentence is hidden or shown', () => {
  assert.equal(noVersionWords(0), null);
  assert.equal(noVersionWords(10), ' For 10 more, no checked version was recorded, so we cannot tell.');
});

test('Given the changed-since filter, then only the changed lessons match', () => {
  const found = rows.filter((r) => matches(r, { q: '', status: 'changed', kind: '' }));
  assert.equal(found.length, facts.changedSinceCheck);
});

test('Given the timeline and the examples, then every report they link is in the repo, at the named lines', () => {
  const links = [...timeline.flatMap((t) => t.links), ...examples.flatMap((e) => [e.report])];
  for (const { url } of links) {
    const file = url.match(/\/blob\/[\w.-]+\/([^?#]+)/)?.[1];
    if (!file) { assert.match(url.slice(repo.length), /^(issues\/\d+|tree\/main\/docs\/audits)$/, url); continue; }
    assert(existsSync(file), url);
    const last = Number(url.match(/L(\d+)$/)?.[1] ?? 0);
    assert(last <= readFileSync(file, 'utf8').split('\n').length, url);
  }
  assert.equal(examples.length, 3);
  const starts = timeline.map((t) => t.from);
  assert.deepEqual(starts, [...starts].sort(), 'Oldest first');
});

test('Given an open ticket with no words for readers, then the build stops', () => {
  assert.deepEqual(openTickets(log.open_tickets).map((t) => t.number), log.open_tickets);
  assert.throws(() => openTickets([999]), /999/);
});

test('Given two dates, then they read as one short range', () => {
  assert.equal(when('2026-12-05', '2026-12-05'), 'December 5, 2026');
  assert.equal(when('2026-12-05', '2026-12-06'), 'December 5 to 6, 2026');
  assert.equal(when('2026-11-30', '2026-12-01'), 'November 30 to December 1, 2026');
  assert.equal(when('2026-12-31', '2027-01-02'), 'December 31, 2026 to January 2, 2027');
  assert.equal(shortDate('2026-12-22'), 'Dec 22, 2026');
});
