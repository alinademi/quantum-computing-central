// Who builds quantum computers: examples by qubit type, each with a source that was read. Not a ranking,
// not complete. An entry is a paper with the maker's researchers as authors, or a marked announcement.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Kind = 'superconducting' | 'ion' | 'atom' | 'light' | 'spin' | 'annealing' | 'topological';
export type Maker = { name: string; org: 'company' | 'government lab'; type: Kind; source: string; read: string; note?: string };

export const TYPES: { value: Kind; label: string }[] = [
  { value: 'superconducting', label: 'Superconducting circuits' },
  { value: 'ion', label: 'Trapped ions' },
  { value: 'atom', label: 'Neutral atoms' },
  { value: 'light', label: 'Light (photons)' },
  { value: 'spin', label: 'Spins in silicon' },
  { value: 'annealing', label: 'Quantum annealing' },
  { value: 'topological', label: 'Topological' },
];

// A to Z.
export const MAKERS: Maker[] = [
  { name: 'Alice & Bob', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2307.06617v2', read: '2026-12-24', note: 'cat qubits' },
  { name: 'Amazon (AWS)', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2409.13025v2', read: '2026-12-24', note: 'cat qubits' },
  { name: 'AQT', org: 'company', type: 'ion', source: 'https://arxiv.org/abs/2101.11390v3', read: '2026-12-24' },
  { name: 'Atom Computing', org: 'company', type: 'atom', source: 'https://arxiv.org/abs/2401.16177v3', read: '2026-12-24' },
  { name: 'D-Wave', org: 'company', type: 'annealing', source: 'https://arxiv.org/abs/2403.00910v2', read: '2026-12-24', note: 'its site also names a gate-model system' },
  { name: 'Diraq', org: 'company', type: 'spin', source: 'https://arxiv.org/abs/2410.15590v2', read: '2026-12-24' },
  { name: 'Google', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2408.13687v1', read: '2026-12-24' },
  { name: 'Google', org: 'company', type: 'atom', source: 'https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/', read: '2026-12-24', note: 'announced March 2026' },
  { name: 'IBM', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2305.13581v2', read: '2026-12-24' },
  { name: 'Infleqtion', org: 'company', type: 'atom', source: 'https://arxiv.org/abs/2112.14589v3', read: '2026-12-24', note: 'paper under its old name, ColdQuanta' },
  { name: 'Intel', org: 'company', type: 'spin', source: 'https://arxiv.org/abs/2410.16583v2', read: '2026-12-24' },
  { name: 'IonQ', org: 'company', type: 'ion', source: 'https://arxiv.org/abs/1903.08181v1', read: '2026-12-24' },
  { name: 'IQM', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2408.12433v1', read: '2026-12-24' },
  { name: 'Lawrence Berkeley National Laboratory', org: 'government lab', type: 'superconducting', source: 'https://arxiv.org/abs/2111.04572v2', read: '2026-12-24' },
  { name: 'Microsoft', org: 'company', type: 'topological', source: 'https://arxiv.org/abs/2401.09549v4', read: '2026-12-24', note: 'announced, disputed' },
  { name: 'NIST', org: 'government lab', type: 'ion', source: 'https://arxiv.org/abs/1604.00032v1', read: '2026-12-24' },
  { name: 'ORCA Computing', org: 'company', type: 'light', source: 'https://arxiv.org/abs/2503.14212v3', read: '2026-12-24', note: 'paper on a memory for photons' },
  { name: 'Origin Quantum', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2407.06687v3', read: '2026-12-24' },
  { name: 'Pasqal', org: 'company', type: 'atom', source: 'https://arxiv.org/abs/2405.19503v1', read: '2026-12-24' },
  { name: 'PsiQuantum', org: 'company', type: 'light', source: 'https://arxiv.org/abs/2404.17570v1', read: '2026-12-24' },
  { name: 'Quandela', org: 'company', type: 'light', source: 'https://arxiv.org/abs/2306.00874v1', read: '2026-12-24' },
  { name: 'Quantinuum', org: 'company', type: 'ion', source: 'https://arxiv.org/abs/2305.03828v2', read: '2026-12-24' },
  { name: 'Quantum Motion', org: 'company', type: 'spin', source: 'https://arxiv.org/abs/2310.20434v1', read: '2026-12-24' },
  { name: 'QuEra', org: 'company', type: 'atom', source: 'https://arxiv.org/abs/2306.11727v1', read: '2026-12-24' },
  { name: 'Rigetti', org: 'company', type: 'superconducting', source: 'https://arxiv.org/abs/2308.09240v2', read: '2026-12-24' },
  { name: 'RIKEN', org: 'government lab', type: 'superconducting', source: 'https://arxiv.org/abs/2606.13010v1', read: '2026-12-24', note: 'paper on the control system for its chip' },
  { name: 'Silicon Quantum Computing', org: 'company', type: 'spin', source: 'https://arxiv.org/abs/2404.08741v2', read: '2026-12-24' },
  { name: 'Xanadu', org: 'company', type: 'light', source: 'https://arxiv.org/abs/2103.02109v1', read: '2026-12-24' },
];

const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const mathLab: MathLab = {
  controls: [{ key: 'type', label: 'Qubit type', initial: 'superconducting', options: [{ value: 'all', label: 'All types' }, ...TYPES] }],
  run: ({ type }) => {
    if (type !== 'all' && !TYPES.some((t) => t.value === type)) throw new InputError('Choose from the menu.');
    return MAKERS.filter((m) => type === 'all' || m.type === type).map((m) => ({
      label: m.name,
      value: [TYPES.find((t) => t.value === m.type)!.label, m.org, `read ${day(m.read)}`, m.note].filter(Boolean).join(', '),
    }));
  },
};

export const guess = makeGuess({
  question: 'Is any maker on this list under two qubit types?',
  choices: ['No, each one has one type', 'Yes, at least one'],
  answer: new Set(MAKERS.map((m) => m.name)).size < MAKERS.length ? 1 : 0,
  why: 'Google is listed twice: superconducting circuits, and neutral atoms since its March 2026 announcement. Pick those types in the lab.',
});
