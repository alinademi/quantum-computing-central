import test from 'node:test';
import assert from 'node:assert/strict';
import { perDevice, fewestDevices, sentShare, size, mathLab, guess } from './gpu-sim.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { basis, apply1, H, X, RZ, type State, type Matrix } from '../quantum.ts';

/** Exchange the top m of the k device-choosing bits with the lowest m bits of an index. */
const swapped = (i: number, m: number, local: number) => {
  for (let j = 0; j < m; j++) {
    const a = j, b = local + j, differ = ((i >> a) ^ (i >> b)) & 1;
    if (differ) i ^= (1 << a) | (1 << b);
  }
  return i;
};

test('Given a list split over devices and m qubits swapped at once, then each device sends the share 1 - 2^-m, equally to the others', () => {
  const n = 10;
  for (let k = 1; k <= 4; k++) for (let m = 1; m <= k; m++) {
    const local = n - k, piece = 2 ** local;
    for (let device = 0; device < 2 ** k; device++) {
      const to = new Map<number, number>();
      for (let j = 0; j < piece; j++) {
        const target = swapped(device * piece + j, m, local) >> local;
        if (target !== device) to.set(target, (to.get(target) ?? 0) + 1);
      }
      assert.equal(to.size, 2 ** m - 1);
      assert.equal([...to.values()].reduce((a, b) => a + b, 0), sentShare(m) * piece);
      assert.ok([...to.values()].every((c) => c === piece / 2 ** m));
    }
  }
});

test('Given gates on a state list, then only some mix amplitudes across devices', () => {
  // 4 qubits on 4 devices: the two highest index bits name the device. Find which devices feed each result.
  const feeds = (gate: Matrix, bit: number) => {
    let crossing = 0;
    for (let i = 0; i < 16; i++) {
      const out: State = apply1(basis(4, i), gate, 3 - bit);
      out.forEach((a, j) => { if ((a.re || a.im) && j >> 2 !== i >> 2) crossing++; });
    }
    return crossing;
  };
  for (const gate of [H, X, RZ(0.7)]) assert.equal(feeds(gate, 0) + feeds(gate, 1), 0);
  for (const bit of [2, 3]) {
    assert.equal(feeds(RZ(0.7), bit), 0);
    assert.ok(feeds(H, bit) > 0);
    // X on a device bit moves whole pieces to another device, unchanged: the devices can be renamed instead.
    for (let i = 0; i < 16; i++) assert.equal(apply1(basis(4, i), X, 3 - bit)[i ^ (1 << bit)].re, 1);
  }
});

test('Given the hardware guide of qsim, then the same memory holds the same numbers of qubits', () => {
  // Single precision: 32 qubits on one 40 GB device, 33 on one 80 GB device, 36 on eight of 80 GB or sixteen of 40 GB.
  for (const [n, memory, devices] of [[32, 40e9, 1], [33, 80e9, 1], [36, 80e9, 8], [36, 40e9, 16]]) {
    assert.ok(perDevice(n, 8, devices) <= memory);
    assert.ok(perDevice(n + 1, 8, devices) > memory);
    assert.equal(fewestDevices(n, 8, memory), devices);
  }
  // 42 qubits in double precision take 64 TiB.
  assert.equal(perDevice(42, 16, 1), 64 * 2 ** 40);
});

test('Given the lab, then rows follow the settings and bad input is refused', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['550 GB', '68.7 GB', 'Yes', '8', '34.4 GB (50% of its piece)', '1.37 s']);
  assert.equal(rows({ qubits: '37' })[2], 'No');
  assert.equal(rows({ swapped: '3' })[4], '60.1 GB (87.5% of its piece)');
  assert.equal(rows({ devices: '1', swapped: 'x' })[4], 'nothing: there is only one device');
  for (const qubits of ['20', '60']) for (const devices of ['1', '2', '16384']) for (const bytes of ['8', '16'])
    assert.ok(rows({ qubits, devices, bytes, memory: '1' }).every((x) => !/NaN|Infinity|undefined/.test(x)));
  const bad: [string, string][] = [['qubits', '19'], ['qubits', '61'], ['qubits', '20.5'], ['memory', '0'], ['speed', '0'], ['swapped', '4'], ['swapped', '0'], ['swapped', 'x']];
  for (const [key, value] of bad) assert.throws(() => rows({ [key]: value }), InputError);
  assert.throws(() => rows({ qubits: '20', devices: '16384', swapped: '7' }), InputError);
  assert.equal(size(999), '999 bytes');
  assert.equal(size(999.6e9), '1 TB');
});

test('Given the guess, then half is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], 'Half');
});
