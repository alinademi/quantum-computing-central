// Published estimates of the machine that would factor an RSA-sized number, side by side.
// Every figure is copied from its source; nothing is derived except which assumptions differ.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathRow } from './math-lab.ts';

export const READ = '24 December 2026';

export type Estimate = {
  id: string;
  source: string; // key in docs/references.md
  name: string;
  date: string;
  status: string;
  who: string;
  bits: number;
  qubits: string;
  time: string;
  error: string;
  timing: string;
  design: string;
};

const GRID = 'surface code; square grid, each qubit linked to its neighbors';
const FAST = '1 µs cycle, 10 µs reaction';
const ATOMS = 'qLDPC codes; atoms that are moved to link them';

export const ESTIMATES: readonly Estimate[] = [
  { id: 'fowler-2012', source: 'fowler-2012-surface', name: 'Fowler and others, 2012', date: 'August 2012', status: 'Published in Physical Review A.', who: 'By university researchers.', bits: 2000, qubits: 'about 1 billion', time: 'about 1 day', error: 'about a tenth of the code threshold', timing: '100 ns measurement', design: GRID },
  { id: 'gidney-2019', source: 'gidney-2021-rsa', name: 'Gidney and Ekerå, 2019', date: 'May 2019', status: 'Published in Quantum, 2021.', who: 'By authors at Google and KTH; Google builds such machines.', bits: 2048, qubits: '20 million', time: '8 hours', error: '0.1% per gate', timing: FAST, design: GRID },
  { id: 'gidney-2025', source: 'gidney-2025-million', name: 'Gidney, 2025', date: 'May 2025', status: 'Preprint.', who: 'Google\u2019s own estimate.', bits: 2048, qubits: 'under 1 million', time: 'under a week', error: '0.1% per gate', timing: FAST, design: GRID },
  { id: 'pinnacle-2026', source: 'webster-2026-pinnacle', name: 'Webster and others (Pinnacle), 2026', date: 'February 2026, version of May 2026', status: 'Preprint.', who: 'Iceberg Quantum\u2019s estimate of its own design.', bits: 2048, qubits: 'under 100,000', time: 'about 1 month', error: '0.1% per gate', timing: FAST, design: 'qLDPC codes; longer links of bounded length' },
  { id: 'beverland-2022', source: 'beverland-2022-estimation', name: 'Beverland and others, 2022', date: 'November 2022', status: 'Preprint.', who: 'Microsoft\u2019s own estimate.', bits: 2048, qubits: '37 million', time: '1.5 days', error: '0.1% per gate', timing: '50 ns gates, 100 ns measurement', design: GRID },
  { id: 'pinnacle-fixed-2026', source: 'webster-2026-fixed', name: 'Webster and others (fixed links), 2026', date: 'September 2026', status: 'Preprint.', who: 'Iceberg Quantum\u2019s estimate of its own design.', bits: 2048, qubits: 'about 120,000', time: 'about 1 month', error: '0.1% per gate', timing: FAST, design: 'qLDPC codes; each qubit has 8 fixed links' },
  { id: 'cain-fast-2026', source: 'cain-2026-atoms', name: 'Cain and others (faster layout), 2026', date: 'March 2026', status: 'Preprint.', who: 'Oratomic\u2019s estimate of its own design (with Caltech).', bits: 2048, qubits: 'about 102,000 atoms', time: '97 days', error: '0.1% per gate', timing: '1 ms cycle', design: ATOMS },
  { id: 'cain-small-2026', source: 'cain-2026-atoms', name: 'Cain and others (small layout), 2026', date: 'March 2026', status: 'Preprint.', who: 'Oratomic\u2019s estimate of its own design (with Caltech).', bits: 2048, qubits: 'about 11,000 atoms', time: 'more than 100 years', error: '0.1% per gate', timing: '1 ms cycle', design: ATOMS },
  { id: 'xue-2026', source: 'xue-2026-modular', name: 'Xue and Covey, 2026', date: 'May 2026, version of December 2026', status: 'Preprint.', who: 'By university researchers.', bits: 2048, qubits: 'about half a million atoms in linked modules', time: '206 days for one run; about 9 runs are expected', error: '0.1% per operation', timing: '1 ms measurement, 100,000 Bell pairs a second between modules', design: 'qLDPC memory and surface-code patches; linked atom modules' },
  { id: 'cat-2026', source: 'pappalardo-2026-cat', name: 'Pappalardo and others (cat qubits), 2026', date: 'October 2026, version of November 2026', status: 'Preprint.', who: 'Alice & Bob\u2019s estimate for its own kind of qubit.', bits: 2048, qubits: 'about 23,000 cat qubits', time: '3.14 days', error: '0.05% phase flips, no bit flips', timing: FAST, design: 'cat qubits with their own codes' },
];

const DIFFERS: [keyof Estimate, string][] = [
  ['bits', 'the size of the number'],
  ['error', 'the error rate'],
  ['timing', 'the speed of the machine'],
  ['design', 'the code and the links between qubits'],
];

export function estimate(id: string): Estimate {
  const found = ESTIMATES.find((e) => e.id === id);
  if (!found) throw new InputError('Choose a listed estimate.');
  return found;
}

/** The assumptions that two estimates do not share. An empty list means like for like. */
export function differences(a: Estimate, b: Estimate): string[] {
  return DIFFERS.filter(([key]) => a[key] !== b[key]).map(([, name]) => name);
}

function describe(side: string, e: Estimate): MathRow[] {
  return [
    { label: `${side} estimate`, value: `${e.name}: ${e.qubits}, ${e.time}, for a ${e.bits}-bit number.` },
    { label: `${side}: assumed machine`, value: `Error: ${e.error}. Speed: ${e.timing}. Design: ${e.design}.` },
    { label: `${side}: source`, value: `${e.date}. ${e.status} ${e.who} Read ${READ}.` },
  ];
}

function meaning(a: Estimate, b: Estimate): string {
  if (a.id === b.id) return 'This is the same estimate twice.';
  if (differences(a, b).length) return 'Do not read the gap as progress: part or all of it may come from the assumptions.';
  const pair = [a.id, b.id].sort().join(' ');
  if (pair === 'gidney-2019 gidney-2025')
    return 'Over 20 times fewer qubits in 2025 than in 2019, on the same assumed machine. The estimated run time goes from 8 hours to a stated bound of under a week. Both are estimates, not runs.';
  return 'The gap comes from the method or the design, not from assuming better hardware.';
}

const options = ESTIMATES.map((e) => ({ value: e.id, label: e.name }));

export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'First estimate', initial: 'gidney-2019', options },
    { key: 'second', label: 'Second estimate', initial: 'gidney-2025', options },
  ],
  run: ({ first, second }) => {
    const a = estimate(first), b = estimate(second), differ = differences(a, b);
    return [
      ...describe('First', a),
      ...describe('Second', b),
      { label: 'Like for like?', value: differ.length ? `No. These differ: ${differ.join('; ')}.` : 'Yes: the same size of number and the same assumed machine.' },
      { label: 'What the gap shows', value: meaning(a, b) },
    ];
  },
};

// Run times of the two Gidney estimates in hours; 168 is the stated bound of one week.
const HOURS = { 'gidney-2019': 8, 'gidney-2025': 168 };
const choices = ['It also gets shorter', 'It stays about 8 hours', 'It gets longer: from 8 hours to a bound of under a week'] as const;
export const guess = makeGuess({
  question: 'Gidney\u2019s 2025 estimate assumes the same machine as the 2019 one and needs over 20 times fewer qubits. What happens to the estimated run time?',
  choices,
  answer: HOURS['gidney-2025'] < HOURS['gidney-2019'] ? 0 : HOURS['gidney-2025'] === HOURS['gidney-2019'] ? 1 : 2,
  why: 'The paper pays for part of the saving with time: more costly gates and fewer factories for the special states they use. The lab starts with these two estimates.',
});
