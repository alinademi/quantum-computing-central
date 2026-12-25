// Texts for the phase labs. PhaseGrid.astro and ModularOrbit.astro use them.
import { num } from './gate-lab.ts';

/** A chance as text, with ≈ when six digits do not hold it exactly. */
export const chance = (p: number) => (Math.abs(+num(p) - p) < 1e-14 ? '' : '≈ ') + num(p);

const places: Record<string, string> = { 'quantum-counting': 'three', 'amplitude-estimation': 'four', 'mc-speedup': 'four', 'option-pricing': 'three' };
/** The rounding of the decoded values, only for the labs that decode a bin into another number. */
export const decodedNote = (mode: string) => places[mode] ? ' Decoded values are rounded to ' + places[mode] + ' decimal places.' : '';
