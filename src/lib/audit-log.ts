// The /audits/ page (#617), from docs/audits/log.json, which scripts/audit_log.py builds.
// Every count and date the page prints is worked out here from that file.
import log from '../../docs/audits/log.json' with { type: 'json' };
import { href, regionName, stop } from './curriculum.ts';
import { fold } from './glossary.ts';
import { longDate } from './blog-date.ts';

const repo = 'https://github.com/alinademi/quantum-computing-central';
const file = (path: string) => `${repo}/blob/main/${path}`;
const issue = (n: number) => ({ label: `Ticket #${n}`, url: `${repo}/issues/${n}` });
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const day = (iso: string) => longDate(utc(iso));
export const shortDate = (iso: string) => utc(iso).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** "December 5, 2026", "December 5 to 6, 2026" or "November 30 to December 1, 2026". */
export function when(from: string, to = from) {
  const a = day(from), b = day(to);
  if (from === to) return a;
  const [start, year] = a.split(', '), month = `${start.split(' ')[0]} `;
  if (!b.endsWith(year)) return `${a} to ${b}`;
  return `${start} to ${b.startsWith(month) ? b.slice(month.length) : b}`;
}

export const kindWords = { second: 'Second read', lesson: 'Lesson review', group: 'Group review', changed: 'Changed parts', none: 'Not recorded' };
export type Kind = keyof typeof kindWords;
// What the passing review of each round says it did. Rounds 1 to 12: every review section says each level was read.
// Round 13: each lesson's note lists the calculations worked again. Rounds 16 to 22: one note shared by many lessons.
const groupRounds = [16, 17, 18, 19, 20, 21, 22];
// A lesson added after the rounds has round null, and no kind of check until its review is on record.
export function kindOf(l: { latest_kind: string | null; round: number | null }): Kind {
  if (l.latest_kind === null) return 'none';
  if (l.latest_kind === 'changed_parts') return 'changed';
  if (l.latest_kind === 'second_read') return 'second';
  if (l.latest_kind === 'lesson_review' || l.round === 13) return 'lesson';
  if (l.round !== null && groupRounds.includes(l.round)) return 'group';
  throw new Error(`audit log: no words for the review of round ${l.round}`);
}

export type Lesson = Omit<(typeof log.lessons)[number], 'round' | 'latest_check' | 'latest_kind' | 'checked_commit' | 'changed_since_check'>
  // full_read and follow_up: only on a lesson of the rounds that was read again in full.
  // checked_commit and changed_since_check are null for a queued lesson, even while log.json holds none.
  & { round: number | null; latest_check: string | null; latest_kind: string | null; checked_commit: string | null; changed_since_check: boolean | null;
    full_read?: string; follow_up?: string | null };
const lessons: Lesson[] = log.lessons;
const inRounds = (...rounds: number[]) => lessons.filter((l) => l.round !== null && rounds.includes(l.round));
const firstRead = (l: Lesson) => l.round !== null && l.round <= 12;
const upTo12 = lessons.filter(firstRead), after12 = lessons.filter((l) => l.round !== null && l.round > 12);
/** The date of the latest check of changed parts, also when a full read came after it. */
export const followUp = (l: Lesson) => l.follow_up ?? (l.latest_kind === 'changed_parts' ? l.latest_check : null);
/** How the "still queued" line starts, or null to leave it out. */
export const queuedWords = (n: number) => n === 0 ? null : `For ${n} ${n === 1 ? 'lesson' : 'lessons'}`;
/** The sentence on lessons with no checked version, or null to leave it out. */
export const noVersionWords = (n: number) => n === 0 ? null : ` For ${n} more, no checked version was recorded, so we cannot tell.`;
const span = (dates: string[]) => { const s = [...dates].sort(); return { from: s[0], to: s[s.length - 1] }; };

export const rows = lessons.map((l) => {
  const kind = kindOf(l), name = stop(l.id).name;
  return {
    id: l.id, name, url: href(l.id), kind, kindWord: kindWords[kind], first: l.first_audit, latest: l.latest_check,
    since: l.changed_since_check === null ? 'Not known' : l.changed_since_check ? 'Yes' : 'No',
    status: l.changed_since_check ? 'changed' : '', report: file(l.report),
    q: fold(`${name} ${l.id} ${regionName(stop(l.id).region)}`),
  };
}).sort((a, b) => a.name.localeCompare(b.name, 'en'));

export function factsOf(all: Lesson[]) {
  const secondRead = all.filter((l) => firstRead(l) || l.full_read !== undefined).length;
  const added = all.filter((l) => l.round === null);
  const notReviewed = added.filter((l) => l.latest_kind === null).length;
  return {
    lessons: all.length,
    reports: all.filter((l) => l.report).length,
    checks: span(all.flatMap((l) => (l.latest_check ? [l.first_audit, l.latest_check] : [l.first_audit]))),
    secondRead,
    narrower: all.length - secondRead - notReviewed,
    added: added.length,
    notReviewed,
    changedAfterAudit: all.filter((l) => l.changed_after_audit).length,
    changedSinceCheck: all.filter((l) => l.changed_since_check === true).length,
    noVersion: all.filter((l) => l.changed_since_check === null).length,
    rounds: Object.keys(log.rounds).length,
    sentBack: Object.values(log.rounds).filter((r) => r.ticket_sent_back).length,
    queued: all.filter((l) => l.round !== null && l.record === 'queued').length,
    accessLimits: log.access_limits,
    ticketsAsOf: log.tickets_as_of,
  };
}
export const facts = factsOf(lessons);

type Link = { label: string; url: string };
export type Row = { from: string; to: string; text: string; links: Link[] };
const row = (dates: { from: string; to: string }, text: string, ...links: Link[]): Row => ({ ...dates, text, links });
const on = (date: string) => ({ from: date, to: date });
const reports = { label: 'Audit reports', url: `${repo}/tree/main/docs/audits` };
const rounds = log.rounds as Record<string, { tickets: number[]; passed: string }>;
/** A review row: the dates and tickets of the named rounds, and how many lessons they hold. */
const reviewed = (text: (n: number) => string, ...ns: number[]) => row(
  span(ns.map((n) => rounds[n].passed)), text(inRounds(...ns).length), ...ns.flatMap((n) => rounds[n].tickets).map(issue));
const later = after12.filter((l) => followUp(l) !== null);
const dec22 = (what: Lesson['dec22']) => upTo12.filter((l) => l.dec22 === what);
const links = log.reading_links;
const n = (x: number) => x.toLocaleString('en-GB');

/** The timeline row for lessons read again in full: none, or one. */
export function readAgainRows(all: Lesson[]): Row[] {
  const again = all.filter((l) => l.full_read !== undefined);
  if (!again.length) return [];
  const ns = [...new Set(again.map((l) => l.round!))].sort((a, b) => a - b);
  const which = ns.length === 1 ? `round ${ns[0]}` : `rounds ${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}`;
  const what = again.length === 1 ? `1 lesson of ${which} was` : `${again.length} lessons of ${which} were`;
  return [row(span(again.map((l) => l.full_read!)), `${what} read again in full.`, reports)];
}

// The rows with a fixed date are written here by hand. The rest are worked out from the data.
export const timeline: Row[] = [
  row(on('2026-11-30'), 'A first pass over the whole site ended with the verdict: fix, not approved.',
    { label: 'First pass report', url: file('docs/adversarial-science-audit-2026-11-30.md') }),
  row(span(upTo12.map((l) => l.first_audit)), `First audit of ${upTo12.length} lessons (rounds 1 to 12).`, reports),
  row(on('2026-12-03'), 'The written audit standard was set.', { label: 'Audit standard', url: file('docs/audits/README.md') }),
  row(on('2026-12-04'), 'Lessons were checked against each other, area by area, for claims that do not agree.',
    { label: 'One area report', url: file('docs/audits/seams-foundations.md') }),
  row(span(after12.map((l) => l.first_audit)), `First audit of ${after12.length} more lessons (rounds 13 to 22).`, reports),
  row(on('2026-12-05'), 'A stricter rule: no lesson passes with a proof or a source still missing. A deep published theorem may be reported with its exact source.',
    issue(519), issue(526)),
  reviewed((c) => `${c} lessons (rounds 1 to 12) had a second read.`, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  reviewed((c) => `${c} lessons (rounds 13 to 15) passed review. Each lesson had its own review.`, 13, 14, 15),
  row(span(later.map((l) => followUp(l)!)), `Fixes and follow-ups were checked on ${later.length} lessons of rounds 13 to 22.`, reports),
  reviewed((c) => `${c} lessons (rounds 16, 17, 18 and 20) passed a group review.`, 16, 17, 18, 20),
  row(on(span(dec22('changed').map((l) => followUp(l)!)).from),
    `Only the changed parts of rounds 1 to 12 were checked again. ${dec22('changed').length} lessons had changed. ${dec22('unchanged').length} had not changed in their text, their own lab code, their curriculum line or their reading list. Shared lab code had changed.`,
    issue(330)),
  row({ from: links.first, to: links.last },
    `Every reading link was opened: ${n(links.uses)} uses of ${n(links.pages)} files or pages. This shows where to read, not that a claim is proved.`,
    { label: 'Reading link record', url: file('docs/audits/reader-links-9.md') }),
  reviewed((c) => `${c} lessons (rounds 19, 21 and 22) passed a group review. The review note says that not every report was read line by line.`, 19, 21, 22),
  ...readAgainRows(lessons),
].sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to));

const open: Record<number, { text: string; lesson?: string }> = {
  5: { text: 'No proof is known for how fast a lattice simulation of particle scattering closes in on the continuum theory. No lesson claims it. The lattice gauge theory lesson says this limit is not established.', lesson: 'lattice-gauge' },
  587: { text: 'Screen reader checks of the pages are not done.' },
};
export function openTickets(numbers: number[]) {
  return numbers.map((number) => {
    const o = open[number];
    if (!o) throw new Error(`audit log: no words for open ticket ${number}`);
    return { number, text: o.text, ticket: issue(number), lesson: o.lesson ? { url: href(o.lesson), name: stop(o.lesson).name } : undefined };
  });
}
export const stillOpen = openTickets(log.open_tickets);

// Pinned to a commit on main, so the line numbers stay right. ?plain=1: a rendered page has no line numbers.
const at = (path: string, lines: string) => ({ label: 'Report line', url: `${repo}/blob/1c30445fab2ed18805c2ee034b953f1618e9f40a/${path}?plain=1#${lines}` });
const example = (title: string, text: string, lesson: string, report: Link) =>
  ({ title, text, lesson: { url: href(lesson), name: stop(lesson).name }, report });
export const examples = [
  example('A number that was rounded too far',
    'A lab said one chance was exactly 63%. The exact value is 5 out of 8, which is 62.5%. The lab now says 62.5%.',
    'uncomputation', at('docs/audits/batch-06.md', 'L72-L74')),
  example('History told too neatly',
    'A lesson said the 1922 Stern and Gerlach experiment showed two spots on a screen. The original report saw two traces of silver with some width, and it did not record single atoms landing. The lesson now says this.',
    'stern-gerlach', at('docs/audits/batch-03.md', 'L112')),
  example('A missing condition',
    'A lesson said that fresh qubits give independent random bits. Qubits can be linked and give the same bit. The lesson now says they must be prepared independently and kept apart.',
    'quantum-random', at('docs/audits/batch-03.md', 'L108')),
];
