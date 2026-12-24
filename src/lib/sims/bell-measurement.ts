// Two photons in a Bell state of polarization meet at a half-and-half beam splitter. The state is evolved, not looked up.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const STATES = ['phi+', 'phi-', 'psi+', 'psi-'];
export const SETUPS = ['two', 'four'] as const;
type Setup = (typeof SETUPS)[number];
const NAME: Record<string, string> = { 'phi+': 'Φ+', 'phi-': 'Φ−', 'psi+': 'Ψ+', 'psi-': 'Ψ−' };
const H = Math.SQRT1_2;
// A photon entering side a or b leaves in both outputs c and d, with a minus sign for b into d.
const SPLIT: Record<string, [string, number][]> = {
  aH: [['cH', H], ['dH', H]], aV: [['cV', H], ['dV', H]], bH: [['cH', H], ['dH', -H]], bV: [['cV', H], ['dV', -H]],
};

/** Amplitude of each pair of output modes, for example 'cH dV'. */
export function afterSplitter(state: string): Record<string, number> {
  const sign = state.endsWith('+') ? 1 : -1;
  const before: [string, string, number][] = state.startsWith('phi') ? [['aH', 'bH', H], ['aV', 'bV', sign * H]] : [['aH', 'bV', H], ['aV', 'bH', sign * H]];
  const after: Record<string, number> = {};
  for (const [first, second, w] of before)
    for (const [x, ux] of SPLIT[first])
      for (const [y, uy] of SPLIT[second]) {
        const key = [x, y].sort().join(' ');
        after[key] = (after[key] ?? 0) + w * ux * uy;
      }
  // Two photons in one mode: the normalized two-photon state carries an extra factor of root 2.
  for (const key of Object.keys(after)) if (key.slice(0, 2) === key.slice(3)) after[key] *= Math.SQRT2;
  return after;
}

/** What the detectors report, with its chance. Two detectors see only the side; four also see the polarization. */
export function patterns(state: string, setup: Setup, counting: boolean): { text: string; p: number }[] {
  const chances = new Map<string, number>();
  for (const [key, amplitude] of Object.entries(afterSplitter(state))) {
    const p = amplitude * amplitude;
    if (p < 1e-12) continue;
    const [x, y] = key.split(' ').map((mode) => (setup === 'two' ? mode[0] : mode));
    const text = x !== y ? `One photon each at ${x} and ${y}` : counting ? `Two photons at ${x}` : `One click at ${x}`;
    chances.set(text, (chances.get(text) ?? 0) + p);
  }
  return [...chances].map(([text, p]) => ({ text, p })).sort((a, b) => a.text.localeCompare(b.text));
}

const sources = (text: string, setup: Setup, counting: boolean): string[] => STATES.filter((s) => patterns(s, setup, counting).some((x) => x.text === text));
const sure = (state: string, setup: Setup, counting: boolean): number =>
  patterns(state, setup, counting).reduce((sum, x) => sum + (sources(x.text, setup, counting).length === 1 ? x.p : 0), 0);
export const named = (setup: Setup, counting: boolean): string[] => STATES.filter((s) => sure(s, setup, counting) > 1e-12);
export const success = (setup: Setup, counting: boolean): number => STATES.reduce((sum, s) => sum + sure(s, setup, counting), 0) / STATES.length;

export const mathLab: MathLab = {
  controls: [
    { key: 'state', label: 'Bell state sent in', initial: 'psi-', options: ['psi-', 'psi+', 'phi+', 'phi-'].map((value) => ({ value, label: NAME[value] })) },
    { key: 'setup', label: 'Detectors', initial: 'two', options: [{ value: 'two', label: 'Two, one on each output' }, { value: 'four', label: 'Four, behind polarizing splitters' }] },
    { key: 'counting', label: 'Can a detector tell two photons from one?', initial: 'yes', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
  ],
  run: ({ state, setup, counting }) => {
    if (!STATES.includes(state) || !(SETUPS as readonly string[]).includes(setup) || !['yes', 'no'].includes(counting)) throw new InputError('Choose a listed state and detector setup.');
    const where = setup as Setup, counts = counting === 'yes';
    const rows = patterns(state, where, counts).map(({ text, p }) => {
      const others = sources(text, where, counts).filter((s) => s !== state).map((s) => NAME[s]);
      const from = others.length ? 'also from ' + others.join(' and ') : `only ${NAME[state]} gives it`;
      return { label: text, value: `chance ${p.toFixed(2)}, ${from}${text.startsWith('One click') ? '; a lost photon looks the same' : ''}` };
    });
    return [
      ...rows,
      { label: 'Chance this state is named for certain', value: sure(state, where, counts).toFixed(2) },
      { label: 'Bell states this setup can name', value: `${named(where, counts).length} of 4` },
      { label: 'Success over the four states, each equally likely', value: success(where, counts).toFixed(2) },
    ];
  },
};

export const guess = makeGuess({
  question: 'Two detectors, one on each output of the splitter. How many of the four Bell states can this name for certain?',
  choices: ['One', 'Two', 'All four'],
  answer: named('two', true).length === 1 ? 0 : named('two', true).length === 2 ? 1 : 2,
  why: 'Only Ψ− sends one photon to each side. The other three send both photons out of one side. Keep two detectors and try all four states.',
});
