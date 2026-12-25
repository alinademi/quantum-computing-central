import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, type Step, type Values } from './gate-lab.ts';
import { lab, thermalWalk } from './gibbs-sampling.ts';

// Expected values: a separate calculation, not this lab's code.
const shown = (s: Step) => (s.rows ?? []).map(r => [r.label, r.value]);
const cases: [Values, number[], string[][]][] = [
  [{ beta: "2", delta: "0.25", steps: "4" }, [0.6224593312018546, 0.37754066879814546], [["Partition function", "1.60653"], ["Mean energy", "0.0943852"], ["Purity", "0.529993"], ["Upward transition (lazy proposal)", "0.303265"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0.376975"], ["Total variation distance to Gibbs distribution", "0.000565571"]]],
  [{ beta: "0.5", delta: "2", steps: "2" }, [0.7310585786300049, 0.2689414213699951], [["Partition function", "1.36788"], ["Mean energy", "0.537883"], ["Purity", "0.606776"], ["Upward transition (lazy proposal)", "0.18394"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0.242076"], ["Total variation distance to Gibbs distribution", "0.0268657"]]],
  [{ beta: "5", delta: "2", steps: "8" }, [0.9999546021312976, 4.5397868702434395e-05], [["Partition function", "1.00005"], ["Mean energy", "0.0000907957"], ["Purity", "0.999909"], ["Upward transition (lazy proposal)", "0.0000227"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0.0000452206"], ["Total variation distance to Gibbs distribution", "1.77271e-7"]]],
  [{ beta: "1", delta: "1", steps: "0" }, [0.7310585786300049, 0.2689414213699951], [["Partition function", "1.36788"], ["Mean energy", "0.268941"], ["Purity", "0.606776"], ["Upward transition (lazy proposal)", "0.18394"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0"], ["Total variation distance to Gibbs distribution", "0.268941"]]],
  [{ beta: "0", delta: "2", steps: "1" }, [0.5, 0.5], [["Partition function", "2"], ["Mean energy", "1"], ["Purity", "0.5"], ["Upward transition (lazy proposal)", "0.5"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0.5"], ["Total variation distance to Gibbs distribution", "0"]]],
  [{ beta: "2", delta: "2", steps: "16" }, [0.9820137900379085, 0.01798620996209156], [["Partition function", "1.01832"], ["Mean energy", "0.0359724"], ["Purity", "0.964675"], ["Upward transition (lazy proposal)", "0.00915782"], ["Downward transition", "0.5"], ["Excited probability after selected steps from ground", "0.017986"], ["Total variation distance to Gibbs distribution", "2.04178e-7"]]],
];
test('Every row and both chances on uneven settings', () => {
  for (const [v, p, rows] of cases) {
    const [step] = lab.run(v);
    assert.equal(step.title, 'Thermal energy distribution');
    assert.equal(step.start, 'two-level Gibbs mixture in energy basis at β = ' + v.beta + ' (the two chain rows start in the ground level)');
    assert.deepEqual(step.distribution!.labels, ['Ground', 'Excited']);
    step.distribution!.p.forEach((x, i) => assert.ok(Math.abs(x - p[i]) < 1e-14));
    assert.deepEqual(shown(step), rows);
  }
});

test('Settings outside the menu are refused, one field at a time', () => {
  for (const bad of [{ beta: '3' }, { delta: '3' }, { steps: '3' }] as Values[]) assert.throws(() => lab.run({ ...defaults(lab), ...bad }), /unsupported menu/);
  for (const [b, g, s] of [[-1, 1, 1], [NaN, 1, 1], [1, -1, 1], [1, NaN, 1], [1, 1, -1], [1, 1, 1.5]]) assert.throws(() => thermalWalk(b, g, s), /invalid thermal walk/);
});
