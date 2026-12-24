// Where the time of one hybrid step goes: shots, classical work, the link there and back, and the queue.
// A plain sum of times that do not overlap. Every number in the lab is made up.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export interface Job { shots: number; shot: number; classical: number; link: number; queue: number }
const parts = (j: Job): number[] => [j.shots * j.shot, j.classical, j.link, j.queue];
/** Seconds for one step. */
export function step(j: Job): number {
  const p = parts(j);
  if (!p.every((x) => Number.isFinite(x) && x >= 0)) throw new InputError('Times: enter values of 0 or more.');
  return p.reduce((a, b) => a + b, 0);
}
/** Inside one run, made-up numbers: the qubits wait at most 100 µs, and the classical chip needs 1 µs of that. */
export const inTime = (link: number): boolean => link + 1e-6 <= 100e-6;

// ---- The lab

const opts = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));
const CONTROLS = [
  { key: 'shots', label: 'Shots per step', initial: '10000', options: opts([['1000', '1,000'], ['10000', '10,000'], ['100000', '100,000']]) },
  { key: 'shot', label: 'Time per shot', initial: '0.0001', options: opts([['0.00001', '10 µs'], ['0.0001', '100 µs'], ['0.001', '1 ms']]) },
  { key: 'classical', label: 'Classical work per step', initial: '1', options: opts([['0.01', '10 ms'], ['1', '1 s'], ['60', '1 min']]) },
  { key: 'link', label: 'Link there and back', initial: '0.1', options: opts([['0.000004', '4 µs'], ['0.001', '1 ms'], ['0.1', '100 ms']]) },
  { key: 'queue', label: 'Queue wait per step', initial: '0', options: opts([['0', 'none'], ['60', '1 min'], ['3600', '1 h']]) },
  { key: 'steps', label: 'Steps in the job', initial: '1', options: opts([['1', '1'], ['100', '100']]) },
];
const sig = (v: number, digits: number) => v.toLocaleString('en-US', { maximumSignificantDigits: digits });
const time = (s: number) => s < 1e-3 ? sig(s * 1e6, 3) + ' µs' : s < 1 ? sig(s * 1e3, 3) + ' ms' : s < 60 ? sig(s, 3) + ' s' : s < 3600 ? sig(s / 60, 3) + ' min' : sig(s / 3600, 3) + ' h';

export const mathLab: MathLab = {
  controls: CONTROLS,
  run: (values) => {
    for (const c of CONTROLS) if (!c.options.some((o) => o.value === values[c.key])) throw new InputError(c.label + ': choose one of the listed values.');
    const j: Job = { shots: Number(values.shots), shot: Number(values.shot), classical: Number(values.classical), link: Number(values.link), queue: Number(values.queue) };
    const one = step(j), share = parts(j).map((x) => sig((100 * x) / one, 2) + '%');
    return [
      { label: 'One step takes', value: time(one) },
      { label: 'Share: shots', value: share[0] },
      { label: 'Share: classical work', value: share[1] },
      { label: 'Share: link', value: share[2] },
      { label: 'Share: queue', value: share[3] },
      { label: 'All steps take', value: time(one * Number(values.steps)) },
      { label: 'Same link inside one run, where the answer is needed in 100 µs (made up)', value: inTime(j.link) ? 'in time' : 'too late: the link alone takes ' + time(j.link) },
    ];
  },
};

const CHOICES = ['25,000 times faster', 'About twice as fast', 'About 5% faster'] as const;
const made = { shots: 10_000, shot: 100e-6, classical: 1, queue: 0 };
const gain = step({ ...made, link: 0.1 }) / step({ ...made, link: 4e-6 });
export const guess = makeGuess({
  question: 'A made-up step takes 2.1 s: 1 s of shots, 1 s of classical work and 0.1 s on the link. You replace the link with one that takes 4 µs, 25,000 times less. The step becomes:',
  choices: CHOICES,
  answer: [25_000, 2, 1.05].findIndex((v) => Math.abs(gain / v - 1) < 0.02),
  why: 'Only the link part can shrink. The step goes from 2.1 s to 2.000004 s, which is about 5% faster.',
});
