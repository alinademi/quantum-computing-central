// Position error of one level inertial axis on a round, non-turning Earth, from constant sensor biases.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const G0 = 9.81, R = 6.371e6;
export const OMEGA_S = Math.sqrt(G0 / R);

/** Error in metres after t seconds from an accelerometer bias b in m/s². */
export const accelError = (b: number, t: number) => (b / OMEGA_S ** 2) * (1 - Math.cos(OMEGA_S * t));
/** Error in metres after t seconds from a gyroscope bias in rad/s. */
export const gyroError = (bias: number, t: number) => bias * R * (t - Math.sin(OMEGA_S * t) / OMEGA_S);

const metres = (x: number) => (x < 1000 ? `${x.toFixed(1)} m` : `${(x / 1000).toFixed(1)} km`);

export const mathLab: MathLab = {
  controls: [
    { key: 'minutes', label: 'Time without a fix', initial: '10', options: [1, 10, 60, 360].map((v) => ({ value: String(v), label: v < 60 ? `${v} min` : `${v / 60} h` })) },
    { key: 'accel', label: 'Accelerometer bias, millionths of g', initial: '7.7', options: ['0', '7.7', '100'].map((v) => ({ value: v, label: v })) },
    { key: 'gyro', label: 'Gyroscope bias, rad/s', initial: '1e-9', options: [{ value: '0', label: '0' }, { value: '1e-9', label: '0.000000001' }, { value: '1e-7', label: '0.0000001' }] },
  ],
  run: (values) => {
    const t = Number(values.minutes) * 60, b = Number(values.accel) * 1e-6 * G0, w = Number(values.gyro);
    if (!(t >= 0 && b >= 0 && w >= 0)) throw new InputError('Choose values from the lists.');
    return [
      { label: 'Error from the accelerometer bias', value: metres(accelError(b, t)) },
      { label: 'Error from the gyroscope bias', value: metres(gyroError(w, t)) },
      { label: 'Accelerometer error with flat-Earth arithmetic', value: metres((b * t * t) / 2) },
    ];
  },
};

const ratio = accelError(1, 120) / accelError(1, 60);
export const guess = makeGuess({
  question: 'An accelerometer has a small constant error. You wait 2 minutes instead of 1. The position error becomes about…',
  choices: ['2 times as large', '4 times as large', '8 times as large'],
  answer: Math.round(ratio) === 4 ? 1 : 0,
  why: 'Early on the error grows with the time squared. Over much longer times the round Earth bends this.',
});
