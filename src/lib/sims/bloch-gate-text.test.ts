import test from 'node:test';
import assert from 'node:assert/strict';
import { amplitude, blochReadout, coordinate, degrees } from './bloch-gate-text.ts';
import { lab as rotations } from './rotations.ts';
import { lab as pauli } from './pauli.ts';

test('whole values are bare, rounded values keep decimals, minus signs are real minus signs', () => {
  assert.deepEqual([0, -0, 1, -1, 1 - 1e-16, -1e-17].map(coordinate), ['0', '0', '1', '−1', '1', '0']);
  // cos 1°, −cos 1°, cos 2°, −sin 1°, −1/2
  assert.deepEqual([0.9998476952, -0.9998476952, 0.9993908270, -0.0174524064, -0.5].map(coordinate), ['0.9998', '−0.9998', '0.999', '−0.017', '−0.500']);
  assert.deepEqual([[0, 1], [0, -1], [-1, 0], [0, -0.5], [-0.25, -0.5]].map(([re, im]) => amplitude({ re, im })), ['i', '−i', '−1', '−0.5i', '−0.25 − 0.5i']);
  assert.deepEqual(['-90', 0, -0, 720].map(degrees), ['−90°', '0°', '0°', '720°']);
});

test('the readout names both amplitudes', () => {
  assert.equal(blochReadout('0', 'RX(90°)', rotations.run({ start: '0', axis: 'X', angle: '90' })[1].state!),
    'Started as |0⟩, after RX(90°): amplitude for 0 is 0.707107, amplitude for 1 is −0.707107i. Bloch arrow (x, y, z) is (0, −1, 0). Ideal chance of 1 (rounded): 50%.');
  assert.equal(blochReadout('0', 'Y (half turn)', pauli.run({ start: '0', axis: 'Y', follow: 'Hadamard' })[1].state!),
    'Started as |0⟩, after Y (half turn): amplitude for 0 is 0, amplitude for 1 is i. Bloch arrow (x, y, z) is (0, 0, −1). Ideal chance of 1 (rounded): 100%.');
});

test('every whole-degree turn: the inverse gives back exact odds, and no rounded value looks exact', () => {
  const back: Record<string, string> = { '0': '0%', '1': '100%', '+': '50%', '−': '50%', '+i': '50%', '−i': '50%' };
  for (const start of Object.keys(back)) for (const axis of ['X', 'Y', 'Z']) for (let angle = -720; angle <= 720; angle++) {
    const steps = rotations.run({ start, axis, angle: String(angle) });
    assert.ok(blochReadout(start, '', steps[2].state!).endsWith(': ' + back[start] + '.'), `${start} ${axis} ${angle}`);
    const text = blochReadout(start, '', steps[1].state!), [, xyz] = text.match(/is \(([^)]*)\)/)!;
    assert.doesNotMatch(text, /-|1\.000/);
    // Only turns by a multiple of 90° put an arrow that starts on an axis back on an axis, unless it lies on the turning axis.
    const fixed = { X: ['+', '−'], Y: ['+i', '−i'], Z: ['0', '1'] }[axis]!.includes(start);
    assert.equal(xyz.split(', ').every(v => /^−?[01]$/.test(v)), fixed || angle % 90 === 0, `${start} ${axis} ${angle}: ${xyz}`);
  }
});
