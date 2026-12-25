import test from 'node:test';
import assert from 'node:assert/strict';
import { type Values } from './gate-lab.ts';
import { guess, lab } from './boson-sampling.ts';

test('guess matches the independent starting example', () => {
  assert.equal(guess.choices[guess.answer], '0');
});

// Expected values: a separate calculation, not this lab's code.
const cases: [Values, number[], string[][]][] = [
  [{ theta: "30", kind: "indistinguishable" }, [0.37499999999999994, 0.2500000000000002, 0.37499999999999994], [["Transmission", "0.75"], ["Bunching probability", "0.75"]]],
  [{ theta: "30", kind: "distinguishable" }, [0.18749999999999997, 0.6250000000000001, 0.18749999999999997], [["Transmission", "0.75"], ["Bunching probability", "0.375"]]],
  [{ theta: "15", kind: "indistinguishable" }, [0.12500000000000003, 0.7500000000000001, 0.12500000000000003], [["Transmission", "0.933013"], ["Bunching probability", "0.25"]]],
  [{ theta: "15", kind: "distinguishable" }, [0.062499999999999986, 0.8750000000000002, 0.062499999999999986], [["Transmission", "0.933013"], ["Bunching probability", "0.125"]]],
  [{ theta: "45", kind: "indistinguishable" }, [0.5000000000000001, 0, 0.5000000000000001], [["Transmission", "0.5"], ["Bunching probability", "1"]]],
  [{ theta: "45", kind: "distinguishable" }, [0.25, 0.5, 0.25], [["Transmission", "0.5"], ["Bunching probability", "0.5"]]],
  [{ theta: "0", kind: "indistinguishable" }, [0, 1.0, 0], [["Transmission", "1"], ["Bunching probability", "0"]]],
  [{ theta: "0", kind: "distinguishable" }, [0, 1.0, 0], [["Transmission", "1"], ["Bunching probability", "0"]]],
  [{ theta: "90", kind: "indistinguishable" }, [0, 1.0, 0], [["Transmission", "0"], ["Bunching probability", "0"]]],
  [{ theta: "90", kind: "distinguishable" }, [0, 1.0, 0], [["Transmission", "0"], ["Bunching probability", "0"]]],
  [{ theta: "60", kind: "indistinguishable" }, [0.375, 0.25, 0.375], [["Transmission", "0.25"], ["Bunching probability", "0.75"]]],
  [{ theta: "60", kind: "distinguishable" }, [0.1875, 0.625, 0.1875], [["Transmission", "0.25"], ["Bunching probability", "0.375"]]],
];
test('Counts, chances and rows for both photon kinds, balanced or not', () => {
  for (const [v, p, rows] of cases) {
    const [step] = lab.run(v);
    assert.equal(step.title, 'Photon-number counts');
    assert.deepEqual(step.distribution!.labels, ['2,0', '1,1', '0,2']);
    step.distribution!.p.forEach((x, i) => assert.ok(Math.abs(x - p[i]) < 1e-14));
    assert.deepEqual(step.rows!.map(r => [r.label, r.value]), rows);
  }
});
