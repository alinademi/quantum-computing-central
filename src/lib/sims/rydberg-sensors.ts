// Reported sensitivities of Rydberg atom field sensors, and two rules:
// with white noise the smallest field in a bandwidth B is S × √B; the field behind an Autler-Townes split
// Δf is h Δf / ℘, times λp/λc when the probe laser is the one scanned (Holloway 2014, arXiv 1405.7066, Eq. 12).
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const H = 6.62607015e-34; // exact SI value

/** Smallest field (same unit as S per √Hz) at signal-to-noise 1 in a bandwidth of B hertz, white noise. */
export const smallest = (S: number, B: number): number => S * Math.sqrt(B);
/** Field amplitude in V/m from the split in hertz and the dipole moment in C m. */
export const fieldFromSplit = (split: number, dipole: number, wavelengthRatio = 1): number => (H * split * wavelengthRatio) / dipole;

interface Result {
  label: string; source: string;
  /** V/cm per √Hz */ sensitivity: number;
  /** Hz */ frequency: number;
  /** Instantaneous bandwidth in Hz, or null when the paper gives none. */ bandwidth: number | null;
  /** What limits it, or null when the paper gives none for this result. */ limit: string | null;
  kind: string;
}

const REPORTED = 'As reported.';
export const RESULTS: Record<string, Result> = {
  '2012': { label: '2012, first cell, 14.23 GHz', source: 'Sedlacek and others, arXiv 1205.4461', sensitivity: 30e-6, frequency: 14.23e9, bandwidth: null, limit: 'the linewidth of the lasers', kind: REPORTED },
  '2020': { label: '2020, local oscillator, 6.94 GHz', source: 'Jing and others, arXiv 1902.11063', sensitivity: 55e-9, frequency: 6.94e9, bandwidth: null, limit: null, kind: REPORTED },
  '2025': { label: '2025, wide band, 16.03 GHz', source: 'Yan and others, arXiv 2506.10541', sensitivity: 222.6e-9, frequency: 16.03e9, bandwidth: 76.8e6, limit: null, kind: 'As reported: the best value.' },
  '2025cavity': { label: '2025, cavity, 6.76 GHz', source: 'Wang and others, arXiv 2502.19761', sensitivity: 2.6e-9, frequency: 6.76e9, bandwidth: null, limit: null, kind: 'Equivalent: worked out from the spread of repeated 5 µs readings near a phase transition. Not a weakest signal that was detected.' },
  '2026': { label: '2026, very low frequency, 1 kHz', source: 'Chandra and others, arXiv 2603.13827', sensitivity: 2e-6, frequency: 1e3, bandwidth: null, limit: 'probe laser intensity noise and power drift', kind: REPORTED },
};

// ---- The lab

const BANDS: Record<string, string> = { '1': '1 Hz', '100': '100 Hz', '10000': '10 kHz', '1000000': '1 MHz', '100000000': '100 MHz' };
const three = (v: number) => v.toLocaleString('en-US', { maximumSignificantDigits: 3 });
const hertz = (f: number) => f >= 1e9 ? `${f / 1e9} GHz` : f >= 1e6 ? `${f / 1e6} MHz` : `${f / 1e3} kHz`;
const perCm = (v: number) => v < 1e-6 ? `${three(v * 1e9)} nV/cm` : v < 1e-3 ? `${three(v * 1e6)} µV/cm` : `${three(v * 1e3)} mV/cm`;

export const mathLab: MathLab = {
  controls: [
    { key: 'result', label: 'Reported receiver', initial: '2020', options: Object.entries(RESULTS).map(([value, r]) => ({ value, label: r.label })) },
    { key: 'band', label: 'Bandwidth you need', initial: '1', options: Object.entries(BANDS).map(([value, label]) => ({ value, label })) },
  ],
  run: ({ result, band }) => {
    if (!Object.hasOwn(RESULTS, result)) throw new InputError('Receiver: choose one of the listed results.');
    if (!Object.hasOwn(BANDS, band)) throw new InputError('Bandwidth: choose one of the listed values.');
    const r = RESULTS[result], B = Number(band);
    const wide = B > r.frequency ? `No number: ${BANDS[band]} is wider than the signal frequency.`
      : r.bandwidth !== null && B > r.bandwidth ? `No number: ${BANDS[band]} is above the reported ${hertz(r.bandwidth)}.` : null;
    return [
      { label: 'Signal frequency', value: hertz(r.frequency) },
      { label: 'Reported sensitivity', value: `${perCm(r.sensitivity)} per √Hz` },
      { label: 'Kind of number', value: r.kind },
      { label: 'Reported instantaneous bandwidth', value: r.bandwidth === null ? 'not given' : hertz(r.bandwidth) },
      { label: 'What limits it, as reported', value: r.limit ?? 'not given' },
      { label: 'Smallest field at signal-to-noise 1, white noise', value: wide ?? perCm(smallest(r.sensitivity, B)) },
      { label: 'Bandwidth check', value: r.bandwidth === null ? 'Bandwidth not given: this assumes the receiver can follow yours.' : wide ? 'Above what was reported.' : 'Within the reported bandwidth.' },
      { label: 'Source', value: r.source },
    ];
  },
};

const CHOICES = ['100 times larger', '10 times larger', 'The same'] as const;
const growth = smallest(1, 100) / smallest(1, 1);
export const guess = makeGuess({
  question: 'A receiver has white noise. You now follow a signal with a bandwidth 100 times wider. The smallest field it can see becomes:',
  choices: CHOICES,
  answer: [100, 10, 1].findIndex((v) => Math.abs(v - growth) < 1e-9),
  why: 'With white noise the smallest field grows with the square root of the bandwidth. The square root of 100 is 10.',
});
