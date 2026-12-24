// Reports on how long a classical computer needs for Google's 2019 sampling task (53 qubits, 20 cycles).
// The figures are copied from each report; only the comparison with the chip is calculated here.
// This is a list of what we read, not of every report.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Report = {
  id: string; name: string; when: string; how: string; run: boolean;
  /** Classical time in seconds, and as the report words it. */
  seconds: number; time: string;
  /** Number of samples the time is for; 0 where the report computes all amplitudes instead. */
  count: number; kind: 'none' | 'correlated' | 'independent'; output: string;
  /** State fidelity or XEB score the report gives for its output. */
  quality: number; qualityText: string; where: string;
};

/** The chip's figures: 200 seconds for a million samples, so 600 for three million, at a score near 0.2%. */
export const chip = { seconds: (count: number) => (count === 3e6 ? 600 : 200), score: 0.002 };
const year = 365.25 * 24 * 3600, day = 24 * 3600;

export const reports: Report[] = [
  { id: 'google-2019', name: 'Google', when: 'October 2019', how: 'Schrödinger-Feynman method, extrapolated to a million processor cores.', run: false,
    seconds: 10000 * year, time: 'Estimated 10,000 years', count: 1e6, kind: 'none', output: 'None made. The estimate is for 1 million independent samples.',
    quality: 0.002, qualityText: 'Planned fidelity 0.2%', where: 'Arute et al., arXiv 1910.11333, page 57' },
  { id: 'ibm-2019', name: 'IBM', when: 'October 2019', how: 'The full state kept in memory and on disks of the Summit supercomputer.', run: false,
    seconds: 2.5 * day, time: 'Estimated 2.5 days', count: 0, kind: 'none', output: 'None made. The estimate is for all amplitudes, from which samples could be drawn.',
    quality: 1, qualityText: 'Planned ideal simulation, higher than the chip', where: 'Pednault et al., arXiv 1910.09534, page 1' },
  { id: 'alibaba-2020', name: 'Huang and coauthors', when: 'May 2020', how: 'Tensor network on a cluster comparable to Summit.', run: false,
    seconds: 20 * day, time: 'Estimated under 20 days', count: 1e6, kind: 'none', output: 'None made. The estimate is for 1 million independent samples.',
    quality: 0.002, qualityText: 'Planned fidelity 0.2%', where: 'Huang et al., arXiv 2005.06787, page 2' },
  { id: 'pan-2021', name: 'Pan and Zhang', when: 'March 2021', how: 'Tensor network on 60 graphics processors (GPUs).', run: true,
    seconds: 5 * day, time: '5 days', count: 1e6, kind: 'correlated', output: '1 million correlated strings: some bits are fixed in all of them.',
    quality: 0.739, qualityText: 'XEB score 0.739', where: 'Pan and Zhang, arXiv 2103.03074, pages 1 and 2' },
  { id: 'zhu-2021', name: 'Zhu and coauthors (University of Science and Technology of China)', when: 'September 2021', how: 'Tensor network on the Summit supercomputer.', run: false,
    seconds: 15.9 * day, time: 'Estimated 15.9 days', count: 3e6, kind: 'none', output: 'None made. The estimate is for 3 million samples.',
    quality: 0.00224, qualityText: 'Planned fidelity 0.224%', where: 'Zhu et al., arXiv 2109.03494, page 5' },
  { id: 'liu-2021', name: 'Liu and coauthors', when: 'October 2021', how: 'Tensor network on a new Sunway supercomputer.', run: true,
    seconds: 304, time: '304 seconds', count: 2 ** 21, kind: 'correlated', output: 'About 2 million correlated amplitudes. The authors say they are correlated (page 19), and so do Zhao et al.',
    quality: 0, qualityText: 'No score for samples is given here', where: 'Liu et al., arXiv 2110.14502, pages 1 and 19' },
  { id: 'pan-2022', name: 'Pan, Chen and Zhang', when: 'November 2021', how: 'Tensor network on 512 GPUs.', run: true,
    seconds: 15 * 3600, time: '15 hours', count: 2 ** 20, kind: 'independent', output: '1,048,576 independent samples.',
    quality: 0.0037, qualityText: 'Estimated fidelity 0.37%', where: 'Pan, Chen and Zhang, arXiv 2111.03011, pages 1 and 2' },
  { id: 'zhao-2024', name: 'Zhao and coauthors', when: 'June 2024', how: 'Tensor network on 1,432 GPUs, then keeping the likeliest strings.', run: true,
    seconds: 86.4, time: '86.4 seconds', count: 3e6, kind: 'independent', output: '3 million independent samples.',
    quality: 0.002, qualityText: 'XEB score 0.2% after picking likely strings; computed state fidelity 0.018%', where: 'Zhao et al., arXiv 2406.18889, pages 1 and 5' },
  { id: 'fu-2024', name: 'Fu and coauthors', when: 'June 2024', how: 'Tensor network on 2,304 GPUs, without picking strings.', run: true,
    seconds: 14.22, time: '14.22 seconds', count: 3e6, kind: 'independent', output: '3 million independent samples.',
    quality: 0.002119, qualityText: 'XEB score 0.212%', where: 'Fu et al., arXiv 2407.00769, pages 9 and 10' },
  { id: 'gao-2025', name: 'Gao and coauthors', when: '2025 (first posted December 2024)', how: 'Tensor network costed for the Frontier supercomputer with 9.2 PB of memory.', run: false,
    seconds: 1.6, time: 'Estimated 1.6 seconds', count: 1e6, kind: 'none', output: 'None made. The estimate is for 1 million noisy samples.',
    quality: 0.0022, qualityText: 'Planned fidelity 0.22%', where: 'Gao et al., Physical Review Letters 134, 090601, page 2, Table I' },
];

/** Run, at least a million independent samples, and a score or fidelity at least the chip's. */
export const matches = (r: Report) => r.run && r.kind === 'independent' && r.count >= 1e6 && r.quality >= chip.score;

const round = (v: number) => Number(v.toPrecision(3)).toLocaleString('en-US');

export function comparison(r: Report): string {
  const ratio = r.seconds / chip.seconds(r.count);
  const base = chip.seconds(r.count) + ' seconds' + (r.count === 0 ? ' for a million samples' : r.count === 3e6 ? ' for three million' : '');
  const bound = r.id === 'alibaba-2020' ? 'Under ' : 'About ';
  return ratio >= 1
    ? bound + round(ratio) + ' times as long as the chip’s ' + base
    : 'About ' + round(1 / ratio) + ' times shorter than the chip’s ' + base;
}

function verdict(r: Report): string {
  if (!r.run) return 'No: it is an estimate, and no samples were made';
  if (r.kind !== 'independent') return 'No: the output is correlated, not independent samples';
  return matches(r) ? 'Yes, by the report’s own figures' : 'No: the score is below the chip’s';
}

export const mathLab: MathLab = {
  controls: [
    { key: 'report', label: 'Report', initial: 'google-2019', options: reports.map((r) => ({ value: r.id, label: r.name.split(' (')[0] + ', ' + r.when.split(' (')[0] })) },
  ],
  run: ({ report }) => {
    const r = reports.find((x) => x.id === report)!;
    return [
      { label: 'Who and when', value: r.name + ', ' + r.when },
      { label: 'Method and machine', value: r.how },
      { label: 'Run or estimate', value: r.run ? 'Run on a computer, as reported' : 'Estimate, not run' },
      { label: 'Classical time', value: r.time },
      { label: 'Time next to the chip', value: comparison(r) },
      { label: 'Output', value: r.output },
      { label: 'Quality', value: r.qualityText },
      { label: 'Did it do the chip’s task?', value: verdict(r) },
      { label: 'Read at', value: r.where },
    ];
  },
};

const offered = ['ibm-2019', 'pan-2021', 'pan-2022'];
export const guess = makeGuess({
  question: 'Which report in this list is the first to make at least a million independent samples at least as good as the chip’s?',
  choices: offered.map((id) => { const r = reports.find((x) => x.id === id)!; return r.name + ', ' + r.when; }),
  answer: offered.indexOf(reports.find(matches)!.id),
  why: 'IBM’s figure was never run, and the March 2021 strings were correlated. Choose each report in the lab and read “Did it do the chip’s task?”.',
});
