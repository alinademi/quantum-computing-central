// A rule for labelling claims of quantum speedup, applied to claims we read about. Nothing is simulated.
// The facts per claim (theorem, reason, end-to-end) come from the sources in docs/audits/stops/use-cases.md,
// read 24 December 2026; only the status is worked out here.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Claim = {
  id: string; name: string;
  /** A theorem that beats every classical method in a named model, with that model. Empty if none. */
  theorem?: string;
  /** Without such a theorem: a named reason to expect a gap larger than a squaring. Empty if none. */
  reason?: string;
  open: string; endToEnd: string; source: string;
};

const none = 'None found in these sources.';
export const claims: Claim[] = [
  { id: 'search', name: 'Searching an unsorted list', theorem: 'About √N checks instead of about N. Model: the list is a sealed box you can only query.',
    open: 'The gain is only a squaring.', endToEnd: none + ' Two of them expect a squaring to be too small to pay off.', source: 'Grover 1996; Hoefler et al. page 4; Dalzell et al. page 81' },
  { id: 'averaging', name: 'Estimating an average by sampling', theorem: 'About 1/ε calls instead of about 1/ε² samples, for error ε. Model: the sampler is a sealed box, and the quantum method can run it backwards.',
    open: 'The gain is only a squaring.', endToEnd: none + ' One priced finance case needs a much faster machine than the survey foresees.', source: 'Brassard et al. Theorem 12; Chakrabarti et al. page 20; Dalzell et al. page 156' },
  { id: 'shallow', name: 'One puzzle for very shallow circuits', theorem: 'A quantum circuit of fixed depth solves it; classical circuits with a fixed number of inputs per gate, even with random bits, need depth that grows with size. Model: circuit depth.',
    open: 'It is a gap in depth, not in running time.', endToEnd: none, source: 'Bravyi, Gosset and König, page 1' },
  { id: 'factoring', name: 'Factoring large numbers (Shor)', reason: 'The best classical method found, after long study, is far slower for large numbers. No one has proved that it must be.',
    open: 'A faster classical method is not ruled out.', endToEnd: 'The whole task is counted: a number goes in, factors come out. No machine can yet run it at key sizes.', source: 'Dalzell et al. pages 115 and 116' },
  { id: 'dynamics', name: 'Simulating how quantum systems change', reason: 'For some models it is as hard as anything a quantum computer can do (BQP-complete), and known classical methods appear to cost exponentially more.',
    open: 'No proof that classical computers must be slow.', endToEnd: none + ' The survey calls direct industrial impact unclear.', source: 'Bao et al. page 1; Dalzell et al. pages 18 and 26' },
  { id: 'chemistry', name: 'Lowest energy of molecules (chemistry)',
    open: 'One paper calls chemistry and materials most promising; a study of this energy task found no evidence yet for an exponential gain.', endToEnd: none, source: 'Hoefler et al. page 4; Lee et al. page 2' },
  { id: 'optimisation', name: 'Optimisation',
    open: 'The general gains known are about a squaring; whether useful problems allow more is open.', endToEnd: none, source: 'Dalzell et al. pages 81 and 87' },
  { id: 'learning', name: 'Machine learning on ordinary data',
    open: 'Matching classical methods seem to rule out an exponential gain for many proposals; some cases are left.', endToEnd: 'The survey knows of no full end-to-end resource estimate for a specific task.', source: 'Dalzell et al. pages 167 and 168' },
  { id: 'equations', name: 'Differential equations',
    open: 'For real problems the benefit appears limited to modest polynomial gains.', endToEnd: none, source: 'Dalzell et al. page 136' },
];

export type Status = 'Proven' | 'Plausible' | 'Unclear';
export const status = (c: Claim): Status => (c.theorem ? 'Proven' : c.reason ? 'Plausible' : 'Unclear');

export const mathLab: MathLab = {
  controls: [{ key: 'claim', label: 'Claim', initial: 'search', options: claims.map((c) => ({ value: c.id, label: c.name })) }],
  run: (values) => {
    const c = claims.find((x) => x.id === values.claim)!;
    return [
      { label: 'A theorem that beats every classical method, in a named model?', value: c.theorem ? 'Yes. ' + c.theorem : 'No' },
      { label: 'If not: a named reason to expect more than a squaring?', value: c.theorem ? 'Not asked' : c.reason ? 'Yes. ' + c.reason : 'No' },
      { label: 'Status by the rule', value: status(c) },
      { label: 'What is left open', value: c.open },
      { label: 'End-to-end gain known?', value: c.endToEnd },
      { label: 'Read in (24 December 2026)', value: c.source },
    ];
  },
};

const words: Status[] = ['Proven', 'Plausible', 'Unclear'];
export const guess = makeGuess({
  question: 'What status does this rule give to factoring large numbers with Shor’s method?',
  choices: words,
  answer: words.indexOf(status(claims.find((c) => c.id === 'factoring')!)),
  why: 'Choose Factoring large numbers in the lab: there is a strong reason, but no theorem against every classical method.',
});
