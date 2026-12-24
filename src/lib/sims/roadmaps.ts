// One line per dated statement by a hardware maker about its own plan. Nothing here is checked by us or ranked.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const READ = '24 December 2026';

export interface Line {
  maker: string;
  /** Date of the document, or "undated". */
  date: string;
  url: string;
  /** Latest year the line names. "End of the decade" is filed as 2030. */
  year: number | null;
  when: string;
  qubits: string | null;
  quality: string | null;
  per: string | null;
  what: string;
}

const line = (maker: string, date: string, url: string, year: number | null, when: string, what: string,
  qubits: string | null = null, quality: string | null = null, per: string | null = null): Line =>
  ({ maker, date, url, year, when, what, qubits, quality, per });

const IONQ = 'https://ionq.com/roadmap';
const PASQAL = 'https://www.pasqal.com/wp-content/uploads/2026/04/Pasqal-Roadmap-2026.pdf';

export const LINES: Line[] = [
  line('Google', 'undated', 'https://quantumai.google/roadmap', null, 'no year in this line',
    'Milestone 6: a large error-corrected computer with 1,000,000 physical qubits', null, 'error rate 10⁻¹³'),
  line('Google', '24 March 2026', 'https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/', 2030,
    'by the end of this decade', 'Commercially relevant quantum computers built on superconducting qubits'),
  line('IBM', '10 June 2025', 'https://www.ibm.com/quantum/blog/large-scale-ftqc', 2029, '2029',
    'Starling, running circuits of 100 million gates', '200'),
  line('IonQ', 'undated', IONQ, 2027, '2027', 'The 2027 entry of the roadmap', '800', 'error below 1 × 10⁻⁷'),
  line('IonQ', '13 June 2025', 'https://ionq.com/blog/ionqs-accelerated-roadmap-turning-quantum-ambition-into-reality', 2030, '2030',
    'A system with over 2,000,000 physical qubits', '40,000 to 80,000', 'error below 10⁻¹², for shallow memory schemes'),
  line('Pasqal', 'undated', PASQAL, 2027, '2027 (estimate)', 'The 2027 column of the roadmap chart', '20', 'fidelity 99.9%'),
  line('Pasqal', 'undated', PASQAL, 2029, '2029 (estimate)', 'The 2029 column of the roadmap chart', '200', 'fidelity 99.999%'),
  line('PsiQuantum', '29 April 2024', 'https://www.psiquantum.com/news-import/psiquantum-to-build-worlds-first-utility-scale-fault-tolerant-quantum-computer-in-australia',
    2027, 'by the end of 2027', 'A site in Brisbane operational. The post gives no year for its first utility-scale system, in the regime of 1,000,000 physical qubits'),
  line('Quantinuum', '10 September 2024', 'https://www.quantinuum.com/blog/quantinuum-accelerates-the-path-to-universal-fault-tolerant-quantum-computing-supports-microsofts-ai-and-quantum-powered-compute-platform-and-the-path-to-a-quantum-supercomputer',
    2027, '2027', 'Sol, with 192 physical qubits', 'about 100', 'error rate about 10⁻⁵'),
  line('QuEra', 'November 2026', 'https://www.quera.com/our-quantum-roadmap', 2028, '2028',
    'Libra, on Amazon Braket', '256', 'target error rate 10⁻⁶', 'operation'),
];

export function matches(year: string, need: string): Line[] {
  return LINES.filter((x) => (year === 'any' || (x.year !== null && x.year <= Number(year)))
    && (need === 'any' || need === 'quality' || x.qubits !== null)
    && (need === 'any' || need === 'count' || x.quality !== null));
}

/** Chance of no error in n operations that fail independently, each with chance p. */
export const errorFree = (p: number, n: number) => (1 - p) ** n;

const YEARS = ['any', '2027', '2028', '2029', '2030'];
const NEEDS = [
  { value: 'any', label: 'Anything' },
  { value: 'count', label: 'Logical qubit count' },
  { value: 'quality', label: 'Logical error figure' },
  { value: 'both', label: 'Count and figure' },
];
const makersIn = (rows: Line[]) => new Set(rows.map((x) => x.maker)).size;

export const mathLab: MathLab = {
  controls: [
    { key: 'year', label: 'Target year', initial: 'any', options: YEARS.map((v) => ({ value: v, label: v === 'any' ? 'Any, or none given' : `By ${v}` })) },
    { key: 'need', label: 'The line must give', initial: 'both', options: NEEDS },
  ],
  run: ({ year, need }) => {
    if (!YEARS.includes(year)) throw new InputError('Target year: choose one of the listed values.');
    if (!NEEDS.some((x) => x.value === need)) throw new InputError('The line must give: choose one of the listed values.');
    const rows = matches(year, need);
    return [
      { label: 'Lines that match', value: `${rows.length} of ${LINES.length}, from ${makersIn(rows)} makers` },
      ...rows.map((x) => ({
        label: `${x.maker}, ${x.when}`,
        value: [
          x.what,
          `logical qubits: ${x.qubits ?? 'none in this line'}`,
          `logical quality: ${x.quality ?? 'none in this line'}`,
          ...(x.quality ? [`per what: ${x.per ?? 'not said'}`] : []),
          `document: ${x.date}, read ${READ}`,
        ].join('\n'),
      })),
    ];
  },
};

const choices = ['7', '4', '1'] as const;
const all = makersIn(matches('2030', 'both'));
export const guess = makeGuess({
  question: 'The lab quotes ten lines from seven makers’ documents. How many makers have one line with all three: a target year, a number of logical qubits, and a figure for how good they are?',
  choices,
  answer: choices.map(Number).indexOf(all),
  why: 'Four: IonQ, Pasqal, Quantinuum and QuEra. Only QuEra’s line says per what: per operation. The lab lists their lines when “The line must give” is set to “Count and figure”.',
});
