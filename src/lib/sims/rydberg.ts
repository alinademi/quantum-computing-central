// The three-pulse blockade gate (Jaksch and others, 2000) on two ideal three-level atoms: π on the control,
// 2π on the target, π on the control. v is the interaction V divided by ħ times the drive rate Ω.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/**
 * Input 11, the only one the interaction touches. The final amplitude on 11 is −(re + i·im); the strong
 * blockade limit is re = 1. `left` is the chance that any atom ends in a Rydberg state, and `angle` is the
 * entangling angle in degrees of the part that stays (180 is a CZ, 0 or 360 does not entangle).
 */
export function outcome(v: number) {
  const s = Math.sqrt(1 + v * v), turn = Math.PI * s, part = (v / s) * Math.sin(turn);
  const re = Math.cos(Math.PI * v) * Math.cos(turn) + Math.sin(Math.PI * v) * part;
  const im = Math.cos(Math.PI * v) * part - Math.sin(Math.PI * v) * Math.cos(turn);
  const phase = (Math.atan2(im, re) * 180) / Math.PI;
  return { re, im, phase, angle: (180 + phase + 360) % 360, left: (Math.sin(turn) / s) ** 2 };
}

const RATIOS = ['0', '1', '3', '10', '30'];
const degrees = (v: number) => Number(v.toFixed(1)) + '°';
const percent = (v: number) => (v < 1e-12 ? '0%' : Number((100 * v).toPrecision(3)) + '%');

export const mathLab: MathLab = {
  controls: [{ key: 'ratio', label: 'Interaction, as a multiple of the drive strength (V/ħΩ)', initial: '3', options: RATIOS.map((value) => ({ value, label: value === '0' ? '0 (no interaction)' : value })) }],
  run: ({ ratio }) => {
    if (!RATIOS.includes(ratio)) throw new InputError('Interaction: choose one of the listed values.');
    const { phase, angle, left } = outcome(Number(ratio));
    const gate = Math.min(angle, 360 - angle) < 0.05 ? '0° (no entangling)' : degrees(angle);
    return [
      { label: 'Start', value: 'Both atoms in state 1, then π on the control, 2π on the target, π on the control' },
      { label: 'Extra phase on input 11, compared with a perfect blockade', value: degrees(Math.abs(phase)) },
      { label: 'Gate angle of what stays (180° is a CZ)', value: gate },
      { label: 'Chance that any atom ends in a Rydberg state, after all three pulses', value: percent(left) },
      { label: 'Precision', value: 'Exact for two ideal three-level atoms; the interaction stays on during all three pulses. No decay or motion.' },
    ];
  },
};

const choices = ['Yes, just as before', 'Yes, but more weakly', 'No, not at all'] as const;
const off = outcome(0).angle;
export const guess = makeGuess({
  question: 'Switch the interaction between the two atoms off. Do the same three pulses still entangle them?',
  choices,
  answer: Math.min(off, 360 - off) < 1 ? 2 : Math.abs(off - 180) < 1 ? 0 : 1,
  why: 'Without interaction each atom only picks up signs of its own, which one-qubit turns could undo. Choose 0: the gate angle is 0°.',
});
