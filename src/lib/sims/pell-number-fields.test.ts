import test from 'node:test';
import assert from 'node:assert/strict';
import { type Values } from './gate-lab.ts';
import { lab, guess, fundamental } from './pell-number-fields.ts';

// Expected values: a separate calculation, not this lab's code.
const cases: [Values, string[][][]][] = [
  [{ D: "2", k: "4" }, [[["x", "3"], ["y", "2"], ["x² − Dy²", "1"], ["ln(x+y√D)", "1.76275"], ["Norm-one ln period", "1.76275"]], [["x", "17"], ["y", "12"], ["x² − Dy²", "1"], ["ln(x+y√D)", "3.52549"], ["Norm-one ln period", "1.76275"]], [["x", "99"], ["y", "70"], ["x² − Dy²", "1"], ["ln(x+y√D)", "5.28824"], ["Norm-one ln period", "1.76275"]], [["x", "577"], ["y", "408"], ["x² − Dy²", "1"], ["ln(x+y√D)", "7.05099"], ["Norm-one ln period", "1.76275"]]]],
  [{ D: "3", k: "4" }, [[["x", "2"], ["y", "1"], ["x² − Dy²", "1"], ["ln(x+y√D)", "1.31696"], ["Norm-one ln period", "1.31696"]], [["x", "7"], ["y", "4"], ["x² − Dy²", "1"], ["ln(x+y√D)", "2.63392"], ["Norm-one ln period", "1.31696"]], [["x", "26"], ["y", "15"], ["x² − Dy²", "1"], ["ln(x+y√D)", "3.95087"], ["Norm-one ln period", "1.31696"]], [["x", "97"], ["y", "56"], ["x² − Dy²", "1"], ["ln(x+y√D)", "5.26783"], ["Norm-one ln period", "1.31696"]]]],
  [{ D: "5", k: "3" }, [[["x", "9"], ["y", "4"], ["x² − Dy²", "1"], ["ln(x+y√D)", "2.88727"], ["Norm-one ln period", "2.88727"]], [["x", "161"], ["y", "72"], ["x² − Dy²", "1"], ["ln(x+y√D)", "5.77454"], ["Norm-one ln period", "2.88727"]], [["x", "2889"], ["y", "1292"], ["x² − Dy²", "1"], ["ln(x+y√D)", "8.66181"], ["Norm-one ln period", "2.88727"]]]],
  [{ D: "6", k: "3" }, [[["x", "5"], ["y", "2"], ["x² − Dy²", "1"], ["ln(x+y√D)", "2.29243"], ["Norm-one ln period", "2.29243"]], [["x", "49"], ["y", "20"], ["x² − Dy²", "1"], ["ln(x+y√D)", "4.58486"], ["Norm-one ln period", "2.29243"]], [["x", "485"], ["y", "198"], ["x² − Dy²", "1"], ["ln(x+y√D)", "6.8773"], ["Norm-one ln period", "2.29243"]]]],
  [{ D: "7", k: "3" }, [[["x", "8"], ["y", "3"], ["x² − Dy²", "1"], ["ln(x+y√D)", "2.76866"], ["Norm-one ln period", "2.76866"]], [["x", "127"], ["y", "48"], ["x² − Dy²", "1"], ["ln(x+y√D)", "5.53732"], ["Norm-one ln period", "2.76866"]], [["x", "2024"], ["y", "765"], ["x² − Dy²", "1"], ["ln(x+y√D)", "8.30598"], ["Norm-one ln period", "2.76866"]]]],
  [{ D: "13", k: "2" }, [[["x", "649"], ["y", "180"], ["x² − Dy²", "1"], ["ln(x+y√D)", "7.16858"], ["Norm-one ln period", "7.16858"]], [["x", "842401"], ["y", "233640"], ["x² − Dy²", "1"], ["ln(x+y√D)", "14.3372"], ["Norm-one ln period", "7.16858"]]]],
];
test('Every D of the menu: each power is the next smallest solution, with its log', () => {
  for (const [v, powers] of cases) {
    const steps = lab.run(v);
    assert.deepEqual(steps.map(s => s.title), powers.map((_, i) => 'Power ' + (i + 1)));
    assert.deepEqual(steps.map(s => s.rows!.map(r => [r.label, r.value])), powers);
  }
  assert.throws(() => fundamental(4), /unsupported toy Pell D/);
  assert.equal(guess.choices[guess.answer], '1');
});
