// The dilution stage in its first approximation (D'Andrea, thesis, arXiv 1904.03307, Eqs. 5.9 and 5.10):
// Q = flow × (95 T² − 11 Tin²) watts, with flow in mol/s of helium-3, T the mixing chamber and Tin the incoming
// helium, in kelvin. With ideal heat exchangers Tin = T, so Q = 84 × flow × T². Low temperatures only.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const cooling = (flow: number, T: number, incoming: number = T): number => flow * (95 * T * T - 11 * incoming * incoming);
/** Chamber temperature whose cooling equals the heat load, with ideal heat exchangers. */
export const coldest = (load: number, flow: number): number => Math.sqrt(load / (84 * flow));

const H = 6.62607015e-34, K = 1.380649e-23; // exact SI values
/** The temperature whose thermal energy kT equals one photon's energy hf. */
export const photonKelvin = (f: number): number => (H * f) / K;
/** Average number of thermal photons in one mode of frequency f at temperature T (Bose-Einstein). */
export const photons = (f: number, T: number): number => 1 / Math.expm1(photonKelvin(f) / T);

// ---- The lab

const LOADS = ['1', '5', '19', '40', '100'];
const FLOWS = ['100', '300', '600', '1000'];
const three = (v: number) => v.toLocaleString('en-US', { maximumSignificantDigits: 3 });

export const mathLab: MathLab = {
  controls: [
    { key: 'load', label: 'Heat into the coldest plate', initial: '19', options: LOADS.map((value) => ({ value, label: value + ' µW' })) },
    { key: 'flow', label: 'Helium-3 flow', initial: '600', options: FLOWS.map((value) => ({ value, label: value + ' µmol/s' })) },
  ],
  run: ({ load, flow }) => {
    if (!LOADS.includes(load)) throw new InputError('Heat: choose one of the listed values.');
    if (!FLOWS.includes(flow)) throw new InputError('Flow: choose one of the listed values.');
    const q = Number(load) * 1e-6, n = Number(flow) * 1e-6;
    return [
      { label: 'Coldest the plate can stay with this heat', value: three(coldest(q, n) * 1000) + ' mK' },
      { label: 'Cooling power at 20 mK, same flow', value: three(cooling(n, 0.02) * 1e6) + ' µW' },
      { label: 'Cooling power at 10 mK, same flow', value: three(cooling(n, 0.01) * 1e6) + ' µW' },
      { label: 'Holds when', value: 'the incoming helium-3 is at the same temperature as the chamber (ideal heat exchangers). A real fridge does worse.' },
    ];
  },
};

const CHOICES = ['The same', 'Half', 'A quarter'] as const;
const share = cooling(1, 0.01) / cooling(1, 0.02);
export const guess = makeGuess({
  question: 'Keep the same helium-3 flow, with the incoming helium at the chamber temperature. You halve the chamber temperature. The cooling power becomes:',
  choices: CHOICES,
  answer: [1, 0.5, 0.25].findIndex((v) => Math.abs(v - share) < 1e-9),
  why: 'Cooling is 84 × flow × T². Half the temperature gives a quarter of the cooling.',
});
