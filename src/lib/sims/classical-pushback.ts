// Claims and one classical reply to each, with the dates of the papers. The lab only counts days between
// the two dates. Sources for every date and statement are linked on the lesson page.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Case = {
  id: string; name: string; claim: string; claimed: string; reply: string; replied: string; task: string; kind: string;
};

export const CASES: Case[] = [
  { id: 'circuits', name: 'Random circuits, 2019', claimed: '2019-10-23', replied: '2021-11-04',
    claim: 'Google estimated 10,000 years for a classical supercomputer',
    reply: 'Pan, Chen and Zhang drew about a million independent samples in 15 hours',
    task: 'Sampling the same circuit, at an estimated fidelity above the chip score', kind: 'Finished run' },
  { id: 'eagle', name: '127 qubits, 2023', claimed: '2023-06-14', replied: '2023-06-26',
    claim: 'IBM and partners presented evidence of use before fault tolerance',
    reply: 'Tindall and others posted a classical computation of the same averages',
    task: 'The same averages; no exact answer for the deepest circuit', kind: 'Finished run' },
  { id: 'jiuzhang', name: 'Light, Jiuzhang 2.0, 2021', claimed: '2021-06-29', replied: '2023-06-06',
    claim: 'A photon machine reported samples far beyond classical methods then known',
    reply: 'Oh and others used photon loss in a tensor network sampler',
    task: 'As close to the ideal circuit as the experiment or closer, on correlation tests; not on every possible test', kind: 'Finished run' },
  { id: 'borealis', name: 'Light, Borealis, 2022', claimed: '2022-06-01', replied: '2023-06-06',
    claim: 'A photonic processor reported a quantum computational advantage',
    reply: 'Oh and others used photon loss in a tensor network sampler',
    task: 'As close to the ideal circuit as the experiment or closer, on correlation tests; not on every possible test', kind: 'Finished run' },
  { id: 'spins', name: 'Spin glasses, 2024', claimed: '2024-03-01', replied: '2025-03-07',
    claim: 'D-Wave and coauthors reported that no known classical method matched its accuracy in reasonable time',
    reply: 'Tindall and others reported that tensor networks reached such accuracy on a range of lattices',
    task: 'Some problem shapes, sizes and quantities; the D-Wave authors say the rest is open', kind: 'Finished runs' },
  { id: 'recommend', name: 'Recommendations, 2016 (theory only)', claimed: '2016-03-29', replied: '2018-07-10',
    claim: 'Kerenidis and Prakash gave a quantum algorithm exponentially faster than known classical ones',
    reply: 'Tang gave a classical algorithm only polynomially slower',
    task: 'The same task, with comparable access to the data', kind: 'Proof about algorithms; nothing was run' },
];

/** Whole days from one ISO date to another. */
export const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const written = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MONTHS[m - 1] + ' ' + y; };

export const mathLab: MathLab = {
  controls: [{ key: 'case', label: 'Case', initial: 'circuits', options: CASES.map((c) => ({ value: c.id, label: c.name })) }],
  run: (v) => {
    const c = CASES.find((x) => x.id === v.case);
    if (!c) throw new InputError('Choose a case from the menu.');
    return [
      { label: 'The claim', value: c.claim },
      { label: 'Claim dated', value: written(c.claimed) },
      { label: 'One classical reply', value: c.reply },
      { label: 'Reply dated', value: written(c.replied) },
      { label: 'What was matched', value: c.task },
      { label: 'Run or estimate', value: c.kind },
      { label: 'Days from claim to this reply', value: String(days(c.claimed, c.replied)) },
    ];
  },
};

const eagle = CASES.find((c) => c.id === 'eagle')!, wait = days(eagle.claimed, eagle.replied);
const answers = ['12 days', 'About 1 year', 'About 5 years'];
export const guess = makeGuess({
  question: 'The paper on the 127-qubit experiment was published on 14 June 2023. How long until a classical computation of the same averages was posted as a preprint?',
  choices: answers,
  answer: answers.indexOf(wait + ' days'),
  why: `It was posted on ${written(eagle.replied)}, ${wait} days later. Other cases took years, and some claims have no answer yet.`,
});
