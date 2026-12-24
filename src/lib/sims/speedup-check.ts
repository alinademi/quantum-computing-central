// Break-even point: M quantum calls of time tq against M^d classical calls of time tc on s processors.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export function breakEven(d: number, tq: number, tc: number, s: number): { calls: number; seconds: number } {
  if (!(d > 1 && tq > 0 && tc > 0 && s >= 1)) throw new InputError('The speedup degree must be above 1 and all times above zero.');
  const calls = ((tq * s) / tc) ** (1 / (d - 1));
  return { calls, seconds: tq * calls };
}

const count = (x: number) => (x < 1e6 ? Math.round(x).toLocaleString('en-US') : x.toExponential(1));
export function span(seconds: number): string {
  const units: [number, string][] = [[31557600, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes']];
  const [size, name] = units.find(([u]) => seconds >= u) ?? [1, 'seconds'];
  const value = Number((seconds / size).toPrecision(2));
  return `${value.toLocaleString('en-US')} ${name}`;
}

const options = (values: [string, string][]) => values.map(([value, label]) => ({ value, label }));

export const mathLab: MathLab = {
  controls: [
    { key: 'd', label: 'Speedup', initial: '2', options: options([['2', 'quadratic (d = 2)'], ['3', 'cubic (d = 3)'], ['4', 'quartic (d = 4)']]) },
    { key: 'tq', label: 'One quantum step', initial: '0.017', options: options([['0.00017', '170 µs, one Toffoli'], ['0.017', '17 ms, 100 Toffolis'], ['0.44', '440 ms, annealing step']]) },
    { key: 'tc', label: 'One classical step', initial: '3.3e-8', options: options([['7e-9', '7 ns'], ['3.3e-8', '33 ns'], ['1e-6', '1 µs']]) },
    { key: 's', label: 'Classical processors', initial: '1', options: options([['1', '1'], ['1000', '1,000'], ['1000000', '1,000,000']]) },
  ],
  run: (values) => {
    const d = Number(values.d);
    const { calls, seconds } = breakEven(d, Number(values.tq), Number(values.tc), Number(values.s));
    return [
      { label: 'Quantum steps at the tie', value: count(calls) },
      { label: 'Classical steps at the tie', value: count(calls ** d) },
      { label: 'Run time at the tie (longer runs favour quantum)', value: span(seconds) },
    ];
  },
};

const growth = breakEven(2, 0.017, 3.3e-8, 1000).seconds / breakEven(2, 0.017, 3.3e-8, 1).seconds;
export const guess = makeGuess({
  question: 'With a quadratic speedup, the classical side gets 1,000 times more processors. The run time at the tie grows about…',
  choices: ['10 times', '1,000 times', 'Not at all'],
  answer: Math.round(growth) === 1000 ? 1 : 0,
  why: 'The tie time grows with the number of processors to the power 1/(d − 1). Set the speedup to quartic and it grows only 10 times.',
});
