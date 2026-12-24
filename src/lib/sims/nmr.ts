// n identical spin-1/2 nuclei at thermal equilibrium at 300 K, and the pseudo-pure state
// (1 - s) I/2^n + s |psi><psi| that unitary steps and averaging can make from them. No couplings, pulses or decoherence.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const PLANCK = 6.62607015e-34, BOLTZMANN = 1.380649e-23, KELVIN = 300;

/** t = tanh(hf / 2kT): the chance along the field minus the chance against it, for one spin. */
export const bias = (mhz: number) => Math.tanh((PLANCK * mhz * 1e6) / (2 * BOLTZMANN * KELVIN));

/** (1 + t)^n - 1, kept accurate for tiny t. */
const grow = (n: number, t: number) => Math.expm1(n * Math.log1p(t));

/** Largest share s: the largest population ((1+t)/2)^n must equal (1 - s)/2^n + s. */
export const share = (n: number, t: number) => grow(n, t) / (2 ** n - 1);

/** Warren's limit on the signal: the largest population minus the smallest. */
export const warren = (n: number, t: number) => (grow(n, t) - grow(n, -t)) / 2 ** n;

/** Braunstein and others (1999): every (1 - s) I/2^n + s rho is separable up to this s. */
export const proofLimit = (n: number) => 1 / (1 + 2 ** (2 * n - 1));

/** Dür, Cirac and Tarrach (1999): a noisy cat state is entangled exactly above this s. */
export const catLimit = (n: number) => 1 / (1 + 2 ** (n - 1));

/** Small numbers as 2.21 × 10⁻⁶, others with three figures. */
function short(x: number) {
  if (x >= 0.001) return x.toPrecision(3);
  const [digits, power] = x.toExponential(2).split('e');
  return `${digits} × 10${[...power].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)] ?? (c === '-' ? '⁻' : '')).join('')}`;
}

const spinCounts = Array.from({ length: 19 }, (_, i) => String(i + 2));
const magnets = ['60', '500', '900'];

export const mathLab: MathLab = {
  controls: [
    { key: 'spins', label: 'Number of spins in each molecule', initial: '7', options: spinCounts.map((value) => ({ value, label: value })) },
    { key: 'magnet', label: 'Magnet, as the radio frequency of hydrogen', initial: '500', options: magnets.map((value) => ({ value, label: `${value} MHz` })) },
  ],
  run: (values) => {
    if (!spinCounts.includes(values.spins) || !magnets.includes(values.magnet)) throw new InputError('Choose from the menus.');
    const n = Number(values.spins), t = bias(Number(values.magnet)), s = share(n, t);
    return [
      { label: 'Spins along the field compared with spins against it, at 300 K', value: `${(t * 100_000).toFixed(2)} more in every 100,000` },
      { label: 'Largest share of the wanted state that mixing steps can give', value: short(s) },
      { label: 'Signal compared with one spin', value: short(s / t) },
      { label: 'Published limit on that signal (Warren), compared with one spin', value: short(warren(n, t) / t) },
      { label: 'Does a proof rule out entanglement in this state?', value: s <= proofLimit(n) ? `Yes: up to a share of ${short(proofLimit(n))}, every such state is separable.` : `The proof is silent above a share of ${short(proofLimit(n))}. That does not mean the state is entangled.` },
      { label: 'Noisy cat state with this share (exact test)', value: s > catLimit(n) ? 'Entangled' : `Not entangled: it would need a share above ${short(catLimit(n))}` },
    ];
  },
};

const fall = share(1, bias(500)) / share(12, bias(500));

export const guess = makeGuess({
  question: 'At room temperature you go from a molecule with 1 spin to one with 12. What happens to the best signal this method can give?',
  choices: ['It grows about 12 times', 'It stays about the same', 'It falls more than 100 times'],
  answer: fall > 100 ? 2 : fall < 0.5 ? 0 : 1,
  why: 'The wanted state is one of 2 to the power n basic states, and at room temperature they are almost equally likely. Each added spin roughly halves its share.',
});
