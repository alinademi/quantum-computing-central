// Texts the shared gate lab prints. They are apart from gate-lab.ts, because other labs parse the strings there.
import { alternateReadout, idealProbabilityText, num, readoutLabel, stepDistribution, type Row, type Step } from './gate-lab.ts';

/** Display form of a printed text: − for minus, i for 1i, × 10ⁿ for e-notation. The row strings themselves stay parseable. */
export const shown = (t: string) => t
  .replace(/(\d)e([-+]?\d+)\b/g, (_, d, e) => d + (+e ? ' × 10' + [...String(+e)].map(x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+x] ?? '⁻').join('') : ''))
  .replace(/(^|[^\w)])-(?=[\d.√])|-(?=[\d.]+i\b)/g, '$1−')
  .replace(/(^|[^\w.])1i\b/g, '$1i');
/** Marks a value as rounded: five or more digits that are no exact binary fraction, or a power of ten. */
export const approx = (t: string) => /≈|× 10[⁻¹²³⁴⁵⁶⁷⁸⁹]/.test(shown(t))
  ? shown(t).replace(/^(?!.*≈)/, '≈ ')
  : ((t.match(/\d+\.\d+/g) ?? []).some(x => x.replace(/^0\.0*|\./g, '').length >= 5 && !Number.isInteger(+x * 2 ** 20)) ? '≈ ' : '') + shown(t);
/** A detail row as shown: commas between matrix entries, ≈ before each rounded entry. */
export const shownRow = (t: string) => t.split(/ {2,}/).map(approx).join(', ');
/** A gate's own matrix is written in the order of its wires; a whole-circuit matrix in the site's order, q0 first. */
export const rowLabel = (s: Step, { label, value }: Row) => {
  const n = Math.log2(value.split(/ {2,}/).length);
  if (!/matrix row /i.test(label) || n < 2) return label;
  const own = label.startsWith('Matrix row ') && s.diagram?.ops[s.diagram.current]?.wires;
  return `${label}, ${(own || [...Array(n).keys()]).map(w => 'q' + w).join(' then ')}`;
};
/** Doubles cannot tell 1 − 10⁻¹⁵ from an exact 1 that went through a few rounded steps. */
export const chanceText = (p: number) => idealProbabilityText(p > 1 - 1e-15 ? 1 : p);
const oneQubit = (s: Step) => s.state?.length === 2;
export const noteText = (s: Step) => shown(oneQubit(s) ? s.note.replace(' Qubit 0 is on the left.', '') : s.note);
export const readoutText = (s: Step, allWires = false) => {
  const text = readoutLabel(s, allWires);
  return oneQubit(s) ? text.replace('Hypothetical all-wire readout (standard basis)', 'Readout if measured now (0 or 1)') : text;
};
/** A conditional state is sampled directly, not by counting rejected preparations. */
export const shotText = (s: Step, n: number) => s.condition
  ? n+' accepted shots, conditional on '+s.condition.outcome+' (branch probability '+approx(num(s.condition.p))+'; expected raw attempts '+approx(num(n/s.condition.p))+')'
  : n+' fresh shots';
/** The spoken status line of a step. */
export const statusText = (s: Step, start: string, i: number, total: number, allWires = false) => {
  const d=stepDistribution(s,allWires);
  const summary=d?d.labels.length<=4?'Ideal probabilities (rounded): '+d.labels.map((v,j)=>v+' '+chanceText(d.p[j])).join(', '):d.labels.length+' possible outcomes':s.note.replace(/\.$/,'');
  return shown('Start or preparation: '+start+'. Step '+(i+1)+' of '+total+': '+s.title+'. '+summary+'.'+(s.condition?' Conditional on '+s.condition.outcome+'; branch probability '+approx(num(s.condition.p))+'. Only accepted shots are counted.':''));
};
/** The note under a lab: only what these steps have. */
export const modelNote = (steps: Step[]) => ['This is an ideal mathematical model, not a quantum device. The computer keeps about 16 digits, so tiny rounding errors can remain. Details and amplitudes usually show up to six digits. A detail with "≈" was rounded. Any other number can be rounded too, even a 0 or a 1. A part smaller than 10⁻¹² is usually shown as 0. Shots use the unrounded chances. Shots at a step with a state act as if you measured for 0 or 1 at that step; they add no measurement to the circuit.',
  steps.some(alternateReadout) ? 'If only some wires are measured, or in another order, the readout follows that list; the hypothetical readout of all wires in standard order is separate.' : '',
  steps.some(s=>s.distribution) ? 'At a step that lists outcomes only, shots draw from the listed outcomes.' : '',
  'Each shot uses a freshly prepared copy.',
  steps.some(s=>s.condition) ? 'Conditional steps count only runs with the stated earlier result.' : '',
  'Change a setting or step to clear old counts.'].filter(Boolean).join(' ');

/** A row whose name is a formula, such as "Unitary check, largest entry of U†U − I": a lab with help shows it from Core on. */
export const signs = (label: string): boolean => /[†⟩]/.test(label);
