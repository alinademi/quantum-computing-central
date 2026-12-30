import test from 'node:test';
import assert from 'node:assert/strict';
import { amplitude, blochReadout, coordinate, degrees } from './bloch-gate-text.ts';
import { lab as rotations } from './rotations.ts';
import { lab as pauli } from './pauli.ts';
import * as lab from './bloch-gate-text.ts';

test('exact values are bare, rounded values have ≈, minus signs are real minus signs', () => {
  assert.deepEqual([0, -0, 1, -1, 1 - 1e-16, -1e-17].map(coordinate), ['0', '0', '1', '−1', '1', '0']);
  // cos 1°, −cos 1°, cos 2°, −sin 1°, −1/2
  assert.deepEqual([0.9998476952, -0.9998476952, 0.9993908270, -0.0174524064, -0.5].map(coordinate), ['≈ 0.9998', '≈ −0.9998', '≈ 0.999', '≈ −0.017', '−0.5']);
  assert.deepEqual([[0, 1], [0, -1], [-1, 0], [0, -0.5], [-0.25, -0.5]].map(([re, im]) => amplitude({ re, im })), ['i', '−i', '−1', '−0.5i', '−0.25 − 0.5i']);
  // One ≈ for the whole number: both parts rounded, one part rounded (1/2 and √3/2, √3/2 and 1/2), only one part there.
  const h = Math.SQRT1_2, t = Math.sqrt(3) / 2;
  assert.deepEqual([[h, 0], [0, -h], [-h, h], [0.5, -t], [t, 0.5], [0.5, 0.5], [-0.75, 0]].map(([re, im]) => amplitude({ re, im })),
    ['≈ 0.707107', '≈ −0.707107i', '≈ −0.707107 + 0.707107i', '≈ 0.5 − 0.866025i', '≈ 0.866025 + 0.5i', '0.5 + 0.5i', '−0.75']);
  assert.deepEqual(['-90', 0, -0, 720].map(degrees), ['−90°', '0°', '0°', '720°']);
});

test('the readout names both amplitudes', () => {
  assert.equal(blochReadout('0', 'RX(90°)', rotations.run({ start: '0', axis: 'X', angle: '90' })[1].state!),
    'Started as |0⟩, after RX(90°): amplitude for 0 is ≈ 0.707107, amplitude for 1 is ≈ −0.707107i. Bloch arrow (x, y, z) is (0, −1, 0). Ideal chance of 1 (rounded): 50%.');
  assert.equal(blochReadout('0', 'Y (half turn)', pauli.run({ start: '0', axis: 'Y', follow: 'Hadamard' })[1].state!),
    'Started as |0⟩, after Y (half turn): amplitude for 0 is 0, amplitude for 1 is i. Bloch arrow (x, y, z) is (0, 0, −1). Ideal chance of 1 (rounded): 100%.');
  // Mixed: cos 60° = 1/2 and cos 120° = −1/2 are exact, sin 60° = sin 120° = √3/2 is not.
  assert.equal(blochReadout('0', 'RY(120°)', rotations.run({ start: '0', axis: 'Y', angle: '120' })[1].state!),
    'Started as |0⟩, after RY(120°): amplitude for 0 is 0.5, amplitude for 1 is ≈ 0.866025. Bloch arrow (x, y, z) is (≈ 0.866, 0, −0.5). Ideal chance of 1 (rounded): 75%.');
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

test('≈ stands before a value exactly when its sine or cosine is not 0, 1/2 or 1 in size, at every whole degree', () => {
  // At a whole or half degree the sine is one of these only at 0°, 30°, 90° and 150° (plus half turns), and has no other short decimal (Niven).
  const exact = (sineOf: number) => [0, 30, 90, 150].includes(((sineOf % 180) + 180) % 180);
  for (let a = -720; a <= 720; a++) {
    const text = blochReadout('0', '', rotations.run({ start: '0', axis: 'Y', angle: String(a) })[1].state!);
    const [, zero, one, x, y, z] = text.match(/for 0 is (.*), amplitude for 1 is (.*)\. Bloch arrow \(x, y, z\) is \((.*), (.*), (.*)\)\./)!;
    // RY(a) on 0: amplitudes cos(a/2) and sin(a/2), arrow (sin a, 0, cos a); cos t = sin(t + 90°).
    assert.deepEqual([zero, one, x, y, z].map(v => !v.startsWith('≈ ')), [exact(a / 2 + 90), exact(a / 2), exact(a), true, exact(a + 90)], `${a}: ${text}`);
  }
});

test('Given any start, axis, angle and step, then no report is longer than its kept room', () => {
  for (const pauli of [true, false]) {
    const room = Math.max(...lab.roomReports(pauli).map((r) => r.length));
    const angles = pauli ? ['180'] : Array.from({ length: 1441 }, (_, i) => String(i - 720));
    for (const words of lab.reportsAt(pauli, angles)) assert(words.length <= room, `${words.length} > ${room}: ${words}`);
  }
});
