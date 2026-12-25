import test from 'node:test';
import assert from 'node:assert/strict';
import { rad, pairState, startText } from './entanglement-entropy.ts';
import { amp, bits, bitsWord, guess, ketLine, readout, surpriseNote, weightsText } from './entanglement-entropy-words.ts';

// Own formulas: E = h(p), and at angle phi the first result has chance (1 + (1 - 2p) cos(phi - alpha))/2.
const h = (p: number) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)));

test('entropies: 0 and 1 only when exact, about before a rounded one', () => {
  assert.deepEqual([0, 4e-31, -1e-16, 1, 1 - 1e-15, 0.469, 0.5, 0.003, 0.9999978].map(bits), ['0', '0', '0', '1', '1', '0.47', '0.50', 'under 0.01', 'over 0.99']);
  assert.deepEqual([0, 1, 0.469, 0.003, 0.9999978].map(bitsWord), ['0 bits', '1 bit', 'about 0.47 bits', 'under 0.01 bits', 'over 0.99 bits']);
});

test('amplitudes: three decimals where two would read 0.00 or 1.00', () => {
  assert.deepEqual([0, 1e-17, 1, -1, 0.6, -0.31, -0.00436, 0.99905].map(amp), ['0', '0', '1', '−1', '0.60', '−0.31', '−0.004', '0.999']);
});

test('the pair as a line: = for an exact ket, ≈ for a rounded one', () => {
  assert.equal(ketLine(0, 0), '|ψ⟩ = |00⟩'); assert.equal(ketLine(1, 0), '|ψ⟩ = |11⟩'); assert.equal(ketLine(1, Math.PI), '|ψ⟩ = −|01⟩');
  assert.equal(ketLine(0.5, 0), '|ψ⟩ = (|00⟩ + |11⟩)/√2'); assert.equal(ketLine(0, rad(90)), '|ψ⟩ = (|00⟩ + |10⟩)/√2');
  assert.equal(ketLine(0.5, Math.PI), '|ψ⟩ = (−|01⟩ + |10⟩)/√2');
  assert.equal(ketLine(0.64, 0), '|ψ⟩ = 0.60|00⟩ + 0.80|11⟩'); assert.equal(ketLine(0.36, Math.PI), '|ψ⟩ = −0.60|01⟩ + 0.80|10⟩');
  assert.equal(ketLine(0.1, 0), '|ψ⟩ ≈ 0.95|00⟩ + 0.32|11⟩');
  // cos 17.5 = 0.95372, sin 17.5 = 0.30071; times sqrt .9 = 0.94868 and sqrt .1 = 0.31623.
  assert.equal(ketLine(0.1, rad(35)), '|ψ⟩ ≈ 0.90|00⟩ − 0.10|01⟩ + 0.29|10⟩ + 0.30|11⟩');
  assert.equal(ketLine(0.01, rad(5)), '|ψ⟩ ≈ 0.99|00⟩ − 0.004|01⟩ + 0.04|10⟩ + 0.10|11⟩');
});

test('whole readouts, to the last word', () => {
  const both = 'B alone has the same entropy, and the pair as a whole, a pure state, has 0.';
  // p = 10%: h(.1) = 0.469. Angle 0 after a turn of 35: chance (1 + 0.8 cos 35)/2 = 0.82766, h = 0.6628.
  assert.equal(readout(0.1, rad(35), 0, 0, 0), `Started as 00, a gate on A and a CNOT make a pair with weight 90% on 00 and 10% on 11, then A alone turned by 35°. The two Schmidt weights are 90% and 10%, so the entanglement entropy is about 0.47 bits. ${both} At 0° A's results give about 0.66 bits of average surprise per shot, above the entanglement entropy. No angle goes below it. No shots yet.`);
  assert.equal(readout(0.64, 0, 0, 3, 4), `Started as 00, a gate on A and a CNOT make a pair with weight 36% on 00 and 64% on 11. The two Schmidt weights are 64% and 36%, so the entanglement entropy is about 0.94 bits. ${both} At 0° A's results give about 0.94 bits of average surprise per shot, equal to the entanglement entropy: this is the basis of A's Schmidt terms. 7 shots on A: 3 gave the first result and 4 the second.`);
  // p = 5%, 5 degrees off: h(.05) = 0.2864, chance (1 + 0.9 cos 5)/2 = 0.94829, h = 0.2937.
  assert.equal(readout(0.05, 0, rad(5), 0, 0), `Started as 00, a gate on A and a CNOT make a pair with weight 95% on 00 and 5% on 11. The two Schmidt weights are 95% and 5%, so the entanglement entropy is about 0.29 bits. ${both} At 5° A's results give about 0.29 bits of average surprise per shot, above the entanglement entropy by less than the rounded numbers show. No angle goes below it. No shots yet.`);
  assert.equal(readout(0.5, rad(35), rad(20), 0, 0), `Started as 00, a gate on A and a CNOT make a pair with weight 50% on 00 and 50% on 11, then A alone turned by 35°. The two weights are 50% and 50%, so the entanglement entropy is 1 bit, one ebit, the most that two qubits can have. ${both} At 20° A's results give 1 bit of average surprise per shot, as at every angle: A alone is in the fully mixed state I/2, a fair coin in every basis. No shots yet.`);
  assert.equal(readout(0, 0, rad(180), 0, 0), `Started as 00, a gate on A and a CNOT make a pair with weight 100% on 00 and 0% on 11. One weight is 100%, so the pair is a product: A is in a pure state, and the entanglement entropy is 0. ${both} At 180° A's results give 0 bits of average surprise per shot, equal to the entanglement entropy: this is the basis of A's Schmidt terms. No shots yet.`);
});

test('every setting of the lab: the numbers and the verdict follow the closed form', () => {
  for (let n = 0; n <= 100; n++) for (let a = 0; a <= 180; a += 5) for (let f = 0; f <= 180; f += 5) {
    const p = n / 100, E = h(p), H = h((1 + (1 - 2 * p) * Math.cos(rad(f - a))) / 2), t = readout(p, rad(a), rad(f), 0, 0), same = n === 50 || (f - a) % 180 === 0;
    const word = (x: number) => (x < 1e-9 ? '0 bits' : x > 1 - 1e-9 ? '1 bit' : x >= 0.995 ? 'over 0.99 bits' : `about ${x.toFixed(2)} bits`);
    const v = n === 50 ? ', as at every angle' : same ? ', equal to' : word(H) === word(E) ? ', above the entanglement entropy by less than the rounded numbers show. No angle' : ', above the entanglement entropy. No angle';
    assert.ok(t.includes(`At ${f}° A's results give ${word(H)} of average surprise per shot${v}`), `${n} ${a} ${f}: ${t}`);
    assert.equal(surpriseNote(H, E), same ? 'bits, equal to S(A)' : `bits, above S(A)${word(H) === word(E) ? ' by less than the rounded numbers show' : ''}`);
    if (f === 0) assert.equal(startText(p, rad(a)).split(', then A alone turned by ')[1], a ? `${a}°.` : undefined);
    if (f === 0) assert.ok(weightsText(pairState(p, rad(a))).includes(n === 0 || n === 100 ? 'the entanglement entropy is 0.' : `the entanglement entropy is ${word(E)}`));
  }
});

test('equal counts still show as shots', () => {
  assert.ok(readout(0.1, 0, 0, 5, 5).endsWith(' 10 shots on A: 5 gave the first result and 5 the second.'));
});

test('Guess: h(0.9) = h(0.1), the same two weights in the other order', () => {
  assert.deepEqual(guess, {
    question: 'The lab starts with p at 10%. Set p to 90%. What happens to the entanglement entropy?',
    choices: ['It goes up', 'It stays the same', 'It goes down'], answer: 1,
    why: 'Set “p, the weight on 11 before the turn” to 90%: the weights are again 90% and 10%, now with the larger one on 11. The order makes no difference, so the entropy is again about 0.47 bits.',
  });
  assert.match(readout(0.9, 0, 0, 0, 0), /The two Schmidt weights are 90% and 10%, so the entanglement entropy is about 0\.47 bits\./);
});
