import test from 'node:test';
import assert from 'node:assert/strict';
import { chance, fisher, quantumFisher, mathLab, guess } from './fisher-information.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-6) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${got} is not ${want}`);
const rad = (degrees: number) => (degrees * Math.PI) / 180;

test('Given a readout, then its information is the squared slope of the chances over the chances', () => {
  for (const r of [1, 0.95, 0.8, 0.5]) for (const d of [10, 30, 60, 90, 135]) {
    const h = 1e-4; // degrees
    const slope = (chance(r, d + h) - chance(r, d - h)) / (2 * rad(h));
    const p = chance(r, d);
    near(fisher(r, d), slope ** 2 / p + slope ** 2 / (1 - p), 1e-5);
  }
});

// Any measurement on the noisy qubit: elements a(I + m.sigma) with |m| <= 1, the a summing to 1 and the a*m to 0.
// Built here from pairs of opposite directions in any tilt, and from three directions 120 degrees apart.
function information(r: number, theta: number, elements: [number, number[]][]): number {
  return elements.reduce((total, [a, m]) => {
    const p = a * (1 + r * (m[0] * Math.cos(theta) + m[1] * Math.sin(theta)));
    const dp = a * r * (-m[0] * Math.sin(theta) + m[1] * Math.cos(theta));
    return p > 1e-12 ? total + dp ** 2 / p : total;
  }, 0);
}

test('Given any measurement of the noisy qubit, then it never gives more than r squared', () => {
  let seed = 7;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let trial = 0; trial < 500; trial++) {
    const r = random(), theta = 2 * Math.PI * random();
    const elements: [number, number[]][] = [];
    const mix = random();
    for (const weight of [mix, 1 - mix]) {
      const z = 2 * random() - 1, around = 2 * Math.PI * random(), flat = Math.sqrt(1 - z * z);
      const m = [flat * Math.cos(around), flat * Math.sin(around), z];
      elements.push([weight / 2, m], [weight / 2, m.map((x) => -x)]);
    }
    assert.ok(information(r, theta, elements) <= r * r + 1e-12);
    const turn = 2 * Math.PI * random();
    const three = [0, 1, 2].map((k): [number, number[]] => [1 / 3, [Math.cos(turn + (2 * Math.PI * k) / 3), Math.sin(turn + (2 * Math.PI * k) / 3), 0]]);
    assert.ok(information(r, theta, three) <= r * r + 1e-12);
  }
});

test('Given the readout at 90 degrees, then it reaches the quantum value', () => {
  for (const r of [1, 0.95, 0.8, 0.5]) near(fisher(r, 90), quantumFisher(r), 1e-12);
});

test('Given a perfect qubit, then every listed angle gives all of it, and a noisy one does not', () => {
  for (const d of [10, 30, 60, 90]) near(fisher(1, d), 1, 1e-9);
  near(fisher(0.8, 30), 0.16 / 0.52, 1e-12); // r^2 sin^2 / (1 - r^2 cos^2) = 0.64*0.25 / (1 - 0.64*0.75)
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -1, 1.1, NaN, Infinity]) assert.throws(() => fisher(bad, 30), InputError);
  for (const bad of [NaN, Infinity]) assert.throws(() => fisher(0.5, bad), InputError);
  assert.throws(() => fisher(1, 0), InputError); // one outcome is certain: the ratio is 0/0
});

// The claims about many qubits in the lesson, with the generator H = half the sum of the Z operators.
type State = [number, number][];
const bits = (x: number) => x.toString(2).split('1').length - 1;
const generator = (state: State, qubits: number) => state.map((_, x) => qubits / 2 - bits(x));
function quantum(state: State, qubits: number): number {
  const h = generator(state, qubits), p = state.map(([re, im]) => re * re + im * im);
  const mean = p.reduce((s, v, x) => s + v * h[x], 0);
  return 4 * p.reduce((s, v, x) => s + v * (h[x] - mean) ** 2, 0);
}
const product = (angles: [number, number][]): State =>
  angles.reduce<State>((state, [tilt, turn]) => [[Math.cos(tilt / 2), 0], [Math.sin(tilt / 2) * Math.cos(turn), Math.sin(tilt / 2) * Math.sin(turn)]]
    .flatMap(([br, bi]) => state.map(([ar, ai]): [number, number] => [ar * br - ai * bi, ar * bi + ai * br])), [[1, 0]]);

test('Given separate qubits the value is at most their number, and a GHZ state gives its square', () => {
  for (let n = 1; n <= 4; n++) {
    for (let k = 0; k < 40; k++) assert.ok(quantum(product(Array.from({ length: n }, (_, q): [number, number] => [1.3 * k + q, 0.7 * k * q])), n) <= n + 1e-9);
    near(quantum(product(Array(n).fill([Math.PI / 2, 0])), n), n, 1e-9);
    const ghz: State = Array.from({ length: 2 ** n }, (_, x) => [x === 0 || x === 2 ** n - 1 ? Math.SQRT1_2 : 0, 0]);
    near(quantum(ghz, n), n * n, 1e-9);
  }
});

test('Given a pure state, then the value is the limit of 4(1 - fidelity) over the step squared', () => {
  const state = product([[1.1, 0.3], [2, 1]]), h = generator(state, 2), step = 1e-4;
  const [re, im] = state.reduce(([a, b], [x, y], i) => [a + (x * x + y * y) * Math.cos(step * h[i]), b - (x * x + y * y) * Math.sin(step * h[i])], [0, 0]);
  near((4 * (1 - re * re - im * im)) / step ** 2, quantum(state, 2), 1e-4);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { r: '1', angle: '90', runs: '10000' });
  // Perfect qubit, best angle: information 1 per run, so 10,000 runs give 0.01 rad.
  const start = text({});
  for (const part of ['0.5', '100%', '0.01 rad']) assert.ok(start.includes(part), part + ' in ' + start);
  // r = 0.8 at 30 degrees: 0.3077 of 0.64 is 48%; 1/sqrt(100 * 0.3077) = 0.18 rad; best 0.125 rad.
  const off = text({ r: '0.8', angle: '30', runs: '100' });
  for (const part of ['0.308', '0.64', '48%', '0.18 rad', '0.125 rad']) assert.ok(off.includes(part), part + ' in ' + off);
  for (const bad of [{ r: '0.7' }, { angle: '0' }, { runs: '5' }] as Record<string, string>[]) assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const r of values('r')) for (const angle of values('angle')) for (const runs of values('runs'))
    for (const row of runMathLab(mathLab, { r, angle, runs })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given a perfect qubit read at 30 degrees, then nothing is lost', () => {
  assert.equal(guess.choices[guess.answer], 'None');
});
