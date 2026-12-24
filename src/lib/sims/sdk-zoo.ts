// A filter over facts read from each project's own pages on 24 December 2026. It ranks nothing.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const KINDS: Record<string, string> = {
  circuit: 'A circuit, gate by gate',
  high: 'A higher-level description that is turned into a circuit',
  optimize: 'An optimization problem',
  light: 'A circuit for light (continuous variables)',
};

export const TOOLS = [
  { name: 'pyQuil (Rigetti)', kinds: ['circuit'], version: '4.24.0', released: '23 December 2026', note: 'Writes programs in the Quil language and runs them on a simulator or on Rigetti computers.' },
  { name: 'Qrisp', kinds: ['high'], version: '0.9.10', released: '17 October 2026', note: 'Calls itself a high-level quantum programming framework.' },
  { name: 'Classiq', kinds: ['high'], version: '1.41.0', released: '22 December 2026', note: 'Its Qmod language describes algorithms at a high level, and an engine turns them into gate circuits.' },
  { name: 'Ocean (D-Wave)', kinds: ['circuit', 'optimize'], version: '9.7.0', released: '18 December 2026', note: 'Takes problems such as QUBO and Ising models for annealers. Its dwave-gate package also builds gate circuits.' },
  { name: 'Strawberry Fields (Xanadu)', kinds: ['light'], version: '0.23.0', released: '1 June 2022', note: 'Its GitHub repository was archived on 16 January 2026 and is read-only.' },
];

export const tools = (kind: string) => TOOLS.filter((t) => t.kinds.includes(kind));

export const mathLab: MathLab = {
  controls: [{ key: 'kind', label: 'What you want to write', initial: 'circuit', options: Object.entries(KINDS).map(([value, label]) => ({ value, label })) }],
  run: ({ kind }) => {
    if (!Object.hasOwn(KINDS, kind)) throw new InputError('Choose one of the listed kinds.');
    return tools(kind).map((t) => ({ label: `${t.name}, version ${t.version}, ${t.released}`, value: t.note }));
  },
};

const choices = ['pyQuil', 'Ocean', 'Strawberry Fields'] as const;
export const guess = makeGuess({
  question: 'Which of these takes an optimization problem for a quantum annealer?',
  choices,
  answer: choices.findIndex((c) => tools('optimize').some((t) => t.name.startsWith(c))),
  why: 'Pick “An optimization problem” in the lab: only Ocean is listed. You give it a problem such as a QUBO. It can build gate circuits too.',
});
