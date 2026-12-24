// A filter over reported memory results: each is one storage time with one efficiency, as its paper gives it.
// Nothing is interpolated or simulated. The fibre beside them is the textbook halving of light every 70 µs at 1.5 µm.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export interface Result { id: string; light: 'single' | 'pulses'; time: number; eff: number; text: string; page: string }

const arxiv = (at: string) => 'https://arxiv.org/pdf/' + at;
/** Times in seconds, efficiencies as fractions. Sorted by storage time. */
export const RESULTS: readonly Result[] = [
  { id: 'erfibre', light: 'single', time: 230e-9, eff: 0.001, page: arxiv('2209.00802v2#page=6'), text: 'Erbium fibre (2024): at least 0.1% up to 230 ns, single photons, fixed delay' },
  { id: 'rb-700ns', light: 'single', time: 0.7e-6, eff: 0.856, page: arxiv('2004.03123v1#page=5'), text: 'Cold rubidium atoms (2019): 85.6% at 0.7 µs, single photons, on demand' },
  { id: 'eu-1us', light: 'pulses', time: 1e-6, eff: 0.803, page: arxiv('2511.05928v1#page=3'), text: 'Europium crystal in a waveguide cavity (2026): 80.3% at 1 µs, faint pulses, fixed delay' },
  { id: 'eu-2us', light: 'pulses', time: 2e-6, eff: 0.752, page: arxiv('2511.05928v1#page=4'), text: 'Europium membrane in a fibre cavity (2026): 75.2% at 2 µs, faint pulses, fixed delay' },
  { id: 'eu-2us-single', light: 'single', time: 2e-6, eff: 0.698, page: arxiv('2511.05928v1#page=5'), text: 'Europium membrane in a fibre cavity (2026): 69.8% at 2 µs, single photons, fixed delay' },
  { id: 'rb-3us', light: 'single', time: 3e-6, eff: 0.781, page: arxiv('2004.03123v1#page=5'), text: 'Cold rubidium atoms (2019): over 78.1% up to 3 µs, single photons, on demand' },
  { id: 'eu-28us', light: 'pulses', time: 28.1e-6, eff: 0.0965, page: arxiv('2511.12537v2#page=4'), text: 'Europium crystal (2025 preprint): 9.65% at 28.1 µs, faint pulses, read by control pulses' },
  { id: 'er-300us', light: 'pulses', time: 300e-6, eff: 0.1036, page: arxiv('2512.17181v3#page=3'), text: 'Erbium crystal (2026): 10.36% at 300 µs by its own measure, pulses of about 720 photons, on demand' },
  { id: 'er-1ms', light: 'pulses', time: 1e-3, eff: 0.0142, page: arxiv('2512.17181v3#page=3'), text: 'Erbium crystal (2026): 1.42% at 1 ms by its own measure, pulses of about 720 photons, on demand' },
  { id: 'eu-5s', light: 'pulses', time: 5.6, eff: 0.082, page: arxiv('2511.12537v2#page=4'), text: 'Europium crystal (2025 preprint): 8.2% at 5.6 s, faint pulses, read by control pulses' },
  { id: 'eu-5min', light: 'pulses', time: 300, eff: 0.00052, page: arxiv('2012.14605v3#page=5'), text: 'Europium crystal (2021): 0.052% at 5 minutes, bright pulses, read by control pulses' },
];

/** Share of 1.5 µm light left after a time t in a telecom fibre: half every 70 µs, about 15 km. */
export const fibre = (t: number): number => 2 ** (-t / 70e-6);

/** Results measured at this storage time or longer, with at least this efficiency. */
export const qualify = (wait: number, least: number, light: string): Result[] =>
  RESULTS.filter((r) => r.time >= wait && r.eff >= least && (light === 'any' || r.light === 'single'));

// ---- The lab

const WAITS: Record<string, string> = { '1e-7': '0.1 µs', '0.000001': '1 µs', '0.00001': '10 µs', '0.0003': '300 µs', '0.001': '1 ms', '1': '1 second', '300': '5 minutes', '3600': '1 hour' };
const LEAST: Record<string, string> = { '0': 'Any', '0.01': '1%', '0.1': '10%', '0.5': '50%', '0.8': '80%' };
const LIGHT: Record<string, string> = { any: 'Single photons or pulses', single: 'Single photons only' };
const options = (map: Record<string, string>) => Object.keys(map).map((value) => ({ value, label: map[value] }))
  .sort((a, b) => (Number(a.value) || 0) - (Number(b.value) || 0));
const share = (p: number) => (p < 1e-5 ? 'under 0.001%' : Number((100 * p).toPrecision(3)) + '%');

export const mathLab: MathLab = {
  controls: [
    { key: 'wait', label: 'Wait you need', initial: '0.000001', options: options(WAITS) },
    { key: 'least', label: 'Lowest efficiency', initial: '0.5', options: options(LEAST) },
    { key: 'light', label: 'Light to store', initial: 'any', options: options(LIGHT) },
  ],
  run: ({ wait, least, light }) => {
    if (!Object.hasOwn(WAITS, wait)) throw new InputError('Wait: choose one of the listed times.');
    if (!Object.hasOwn(LEAST, least)) throw new InputError('Efficiency: choose one of the listed values.');
    if (!Object.hasOwn(LIGHT, light)) throw new InputError('Light: choose one of the listed kinds.');
    const found = qualify(Number(wait), Number(least), light);
    return [
      { label: 'Results measured at your wait or longer', value: found.length ? found.map((r) => '• ' + r.text).join('\n') : 'none of the results listed here' },
      { label: 'Share of 1.5 µm light left in a fibre after your wait', value: share(fibre(Number(wait))) },
      { label: 'Not in this filter', value: 'The 92.0% cesium result (no storage time in its text) and the praseodymium crystal (no efficiency taken).' },
    ];
  },
};

/** Share of the erbium crystal paper's light that got to its output fibre with no storage at all. Its 10.36% does not count this loss. */
export const TO_OUTPUT = 0.2;
const at = RESULTS.find((r) => r.id === 'er-300us')!, arrived = TO_OUTPUT * at.eff, kept = fibre(at.time);
const choices = ['The fibre', 'The erbium crystal memory', 'About the same from both'] as const;
export const guess = makeGuess({
  question: 'Light at 1.5 µm must wait 300 µs. You can send it round a long telecom fibre, or store it in an erbium crystal memory reported in 2025. From which does more of the energy arrive, counting what the memory set-up loses on the way to its output? This compares energy only, not which is a finished memory.',
  choices,
  answer: arrived / kept > 1.2 ? 1 : arrived / kept < 0.8 ? 0 : 2,
  why: 'The fibre halves the light every 70 µs, so about ' + share(kept) + ' arrives. The paper gives the memory 10.36% at 300 µs, but only 20% of the light reached the output fibre even without storing it: of about 720 photons in a pulse, about 14 came out, about 2%.',
});
