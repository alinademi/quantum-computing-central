// Years between an experiment and the prize that honoured its authors. Experiment years and pages are from the
// Royal Swedish Academy of Sciences' scientific backgrounds (2012 p. 9; 2022 pp. 9-12) and its 2025 release.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const experiments = [
  { key: 'freedman', label: 'Bell test by Freedman and Clauser', year: 1972, prize: 2022 },
  { key: 'aspect', label: 'Bell test with switched settings, Aspect and others', year: 1982, prize: 2022 },
  { key: 'cnot', label: 'Two-qubit gate on one ion, Wineland\'s group', year: 1995, prize: 2012 },
  { key: 'cat', label: 'Cat state of light in a cavity, Haroche\'s group', year: 1996, prize: 2012 },
  { key: 'teleport', label: 'Teleportation, Zeilinger\'s group', year: 1997, prize: 2022 },
  { key: 'circuit', label: 'Circuit experiments of Clarke, Devoret and Martinis', year: 1985, prize: 2025 },
];
export const wait = (e: (typeof experiments)[number]): number => e.prize - e.year;

// ---- The lab

export const mathLab: MathLab = {
  controls: [{ key: 'experiment', label: 'Experiment', initial: 'circuit', options: experiments.map((e) => ({ value: e.key, label: e.label })) }],
  run: ({ experiment }) => {
    const e = experiments.find((x) => x.key === experiment);
    if (!e) throw new InputError('Experiment: choose one of the listed values.');
    return [
      { label: 'Year run or published', value: String(e.year) },
      { label: 'Year of the prize', value: String(e.prize) },
      { label: 'Years between', value: String(wait(e)) },
    ];
  },
};

const CHOICES = ['About 10 years', 'About 20 years', 'About 40 years'] as const;
const years = wait(experiments.find((e) => e.key === 'circuit')!);
export const guess = makeGuess({
  question: 'The 2025 winners did the prize experiments in 1984 and 1985. How long until the prize?',
  choices: CHOICES,
  answer: [10, 20, 40].findIndex((v) => Math.abs(v - years) <= 2),
  why: 'The experiments were run in 1984 and 1985 and the prize came in 2025, 40 years after the later one.',
});
