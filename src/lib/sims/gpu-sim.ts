// How a list of 2^n amplitudes is split over 2^k devices, and what one swap of device-choosing qubits
// with qubits inside the device sends over the network. Arithmetic only: no speed is measured.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

/** Bytes of the list each device holds. */
export const perDevice = (n: number, bytes: number, devices: number) => (2 ** n * bytes) / devices;
/** Fewest devices, a power of two, whose memory holds the list. */
export function fewestDevices(n: number, bytes: number, memory: number): number {
  let devices = 1;
  while (perDevice(n, bytes, devices) > memory) devices *= 2;
  return devices;
}
/** Share of its own piece each device sends when m device-choosing qubits are swapped in one step. */
export const sentShare = (m: number) => 1 - 2 ** -m;

const UNITS = ['bytes', 'kB', 'MB', 'GB', 'TB', 'PB', 'EB'];
export function size(x: number): string {
  let i = 0;
  while (x >= 999.5 && i < UNITS.length - 1) { x /= 1000; i++; }
  return Number(x.toPrecision(3)) + ' ' + UNITS[i];
}
const whole = (text: string, label: string, low: number, high: number) => {
  const x = parseDecimal(text, label, low, high);
  if (!Number.isInteger(x)) throw new InputError(label + ' must be a whole number.');
  return x;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Qubits', initial: '36', hint: '20 to 60' },
    { key: 'bytes', label: 'Precision', initial: '8', options: [{ value: '8', label: 'Single: 8 bytes an amplitude' }, { value: '16', label: 'Double: 16 bytes an amplitude' }] },
    { key: 'memory', label: 'Memory of one device (GB, 10^9 bytes)', initial: '80', hint: '1 to 9999' },
    { key: 'devices', label: 'Devices', initial: '8', options: Array.from({ length: 15 }, (_, k) => ({ value: String(2 ** k), label: String(2 ** k) })) },
    { key: 'swapped', label: 'Qubits swapped in one step', initial: '1', hint: '1 up to the number of device-choosing qubits' },
    { key: 'speed', label: 'Sending speed of each device (GB a second)', initial: '25', hint: '0.1 to 9999' },
  ],
  run: (v) => {
    const n = whole(v.qubits, 'Qubits', 20, 60), bytes = Number(v.bytes), devices = Number(v.devices);
    const memory = parseDecimal(v.memory, 'Memory of one device', 1, 9999) * 1e9, speed = parseDecimal(v.speed, 'Sending speed', 0.1, 9999) * 1e9;
    const k = Math.log2(devices), most = Math.min(k, n - k);
    const piece = perDevice(n, bytes, devices);
    const rows = [
      { label: 'The whole list', value: size(2 ** n * bytes) },
      { label: 'Piece on each device', value: size(piece) },
      { label: 'Does the list alone fit?', value: piece <= memory ? 'Yes' : 'No' },
      { label: 'Fewest devices that hold the list', value: String(fewestDevices(n, bytes, memory)) },
    ];
    if (!k) return [...rows, { label: 'Sent over the network', value: 'nothing: there is only one device' }];
    const m = whole(v.swapped, 'Qubits swapped in one step', 1, most), sent = sentShare(m) * piece;
    return [
      ...rows,
      { label: 'Each device sends, in this scheme', value: size(sent) + ' (' + Number((100 * sentShare(m)).toPrecision(4)) + '% of its piece)' },
      { label: 'Time to send that at the stated speed (arithmetic)', value: Number((sent / speed).toPrecision(3)) + ' s' },
    ];
  },
};

// Count it on a small list: 6 qubits, 4 devices, swap one device-choosing bit (bit 4) with a bit inside (bit 0).
const moved = Array.from({ length: 64 }, (_, i) => ((i >> 4) & 1) !== (i & 1)).filter(Boolean).length / 64;
const answers = ['A quarter', 'Half', 'All of it'];
export const guess = makeGuess({
  question: 'A gate needs one of the qubits that choose the device. In the swap scheme, that qubit is first swapped with one inside the device. What share of its own piece does each device send?',
  choices: answers,
  answer: moved === 0.5 ? 1 : moved < 0.5 ? 0 : 2,
  why: 'Only the amplitudes whose two swapped bits differ have to move, and that is half of them. Other schemes send other amounts, and some gates need nothing sent.',
});
