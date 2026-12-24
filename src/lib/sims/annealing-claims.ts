// Who ran which lattice in the 2025 spin-glass dynamics dispute. Nothing is simulated: every size and comparison
// is copied from the report itself (sources and pages in docs/audits/stops/annealing-claims.md).
// Spins are counted as the report counts them. This is a list of what we read, not of every report.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export const lattices = [
  ['square', 'Square grid (2D), rolled into a cylinder'],
  ['diamond', 'Diamond (3D)'],
  ['cubic', 'Cubic with paired spins (3D)'],
  ['biclique', 'Biclique: two groups, fully linked to each other'],
] as const;
export type Lattice = (typeof lattices)[number][0];

/** Largest sizes in the original paper's annealer runs. */
export const original: Record<Lattice, number> = { square: 324, diamond: 567, cubic: 432, biclique: 96 };

export type Report = { id: string; date: string; who: string; venue: string; dwave: boolean; runs: Partial<Record<Lattice, { spins: number; against: string }>> };

const mps = 'exact-style matrix product state answers';
export const reports: Report[] = [
  { id: 'tindall-v1', date: '7 March 2025', who: 'Tindall and coauthors', venue: 'preprint, first version', dwave: false, runs: {
    square: { spins: 324, against: mps + ' up to 64 spins, above that the expected scaling' },
    diamond: { spins: 50, against: mps },
    cubic: { spins: 54, against: mps },
  } },
  { id: 'mauron', date: '11 March 2025', who: 'Mauron and Carleo', venue: 'preprint', dwave: false, runs: {
    diamond: { spins: 128, against: 'annealer results up to 50 spins; above that the error is extrapolated. Shortest anneal time only' },
  } },
  { id: 'nocera', date: '21 August 2025', who: 'Nocera and coauthors', venue: 'preprint', dwave: true, runs: {
    diamond: { spins: 50, against: mps },
    cubic: { spins: 128, against: mps + ' up to 54 spins, above that the annealer' },
  } },
  { id: 'tindall-v4', date: 'May 2026', who: 'Tindall and coauthors', venue: 'journal (Science)', dwave: false, runs: {
    square: { spins: 324, against: mps + ' up to 64 spins, above that the expected scaling' },
    diamond: { spins: 900, against: mps + ' up to 50 spins; no exact answer at 900, only internal checks' },
    cubic: { spins: 54, against: mps },
  } },
  { id: 'sels', date: '18 June 2026', who: 'Sels', venue: 'preprint', dwave: false, runs: {
    biclique: { spins: 256, against: 'exact simulation up to 16 spins, then theory. Unpaired spins, unlike the chip’s runs' },
  } },
  { id: 'wiersema', date: '1 September 2026', who: 'Wiersema (also a coauthor of the original)', venue: 'preprint', dwave: false, runs: {
    square: { spins: 64, against: mps },
    diamond: { spins: 128, against: mps + ' at small sizes; none at 128' },
    cubic: { spins: 54, against: mps },
    biclique: { spins: 72, against: 'the annealer’s own results' },
  } },
];

export const label = (r: Report) => `${r.date}: ${r.who}, ${r.venue}${r.dwave ? ', D-Wave coauthors' : ''}`;

export const mathLab: MathLab = {
  controls: [{ key: 'lattice', label: 'Lattice', initial: 'square', options: lattices.map(([value, text]) => ({ value, label: text })) }],
  run: (values) => {
    const lattice = values.lattice as Lattice;
    return [
      { label: 'March 2025: the original claim, Science, D-Wave coauthors', value: `Annealer runs up to ${original[lattice]} spins` },
      ...reports.map((r) => {
        const x = r.runs[lattice];
        return { label: label(r), value: x ? `Run, up to ${x.spins} spins. Compared with ${x.against}.` : 'Not run on this lattice' };
      }),
    ];
  },
};

const first = reports[0];
export const guess = makeGuess({
  question: 'Which lattice did the first tensor-network reply, of 7 March 2025, not run?',
  choices: ['Square grid', 'Diamond', 'Cubic with paired spins', 'Biclique'],
  answer: lattices.findIndex(([id]) => !first.runs[id]),
  why: 'Choose Biclique in the lab: the 7 March 2025 line says it was not run.',
});
