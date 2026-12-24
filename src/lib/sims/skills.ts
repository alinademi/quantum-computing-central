// Skills listed for each job role in Hughes et al., arXiv:2109.03601v1, Table I, p. 5:
// a survey in 2020 (131 companies asked, 57 answered). A skill is listed when more than half
// of those answering about the role marked it as primary. `quantum` is what the table prints in bold.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const ROLES: { id: string; name: string; skills: string[]; quantum: string[] }[] = [
  { id: 'solutions', name: 'Applications or solutions architect', skills: ['AI/ML algorithm development', 'Applications design', 'Computer science and engineering'], quantum: ['Quantum algorithm development'] },
  { id: 'circuit-designer', name: 'Circuit designer', skills: ['Analog circuit design', 'Digital circuit design', 'Electronics', 'Modeling or simulation'], quantum: [] },
  { id: 'chemist', name: 'Computational chemist', skills: ['Software development'], quantum: ['Quantum algorithm development', 'Quantum science (chemistry, physics, etc.)'] },
  { id: 'control', name: 'Control systems engineer', skills: ['Circuit or system testing', 'Control theory', 'Noise measurement and analysis'], quantum: [] },
  { id: 'data', name: 'Data scientist', skills: ['AI/ML algorithm development'], quantum: [] },
  { id: 'devops', name: 'DevOps or database engineer', skills: ['Software development'], quantum: [] },
  { id: 'device', name: 'Device or component engineer', skills: [], quantum: [] },
  { id: 'ec-scientist', name: 'Error correction scientist', skills: ['Theoretical mathematics or statistics'], quantum: ['Error correction', 'Quantum algorithm development', 'Quantum science (chemistry, physics, etc.)'] },
  { id: 'experimentalist', name: 'Experimental physicist', skills: [], quantum: ['Quantum photonic/laser physics', 'Quantum science (chemistry, physics, etc.)', 'Quantum sensor physics'] },
  { id: 'photonics-engineer', name: 'Photonics or optics engineer or scientist', skills: ['Photonics circuit design'], quantum: ['Quantum photonic/laser physics'] },
  { id: 'algorithm-developer', name: 'Quantum algorithm developer', skills: ['AI/ML algorithm development'], quantum: ['Quantum algorithm development'] },
  { id: 'programmer', name: 'Software programmer', skills: ['Software development'], quantum: [] },
  { id: 'technician', name: 'System assembly or maintenance technician', skills: ['Mechanical assembly'], quantum: [] },
  { id: 'test-engineer', name: 'Test or measurement engineer', skills: ['Device testing and characterization'], quantum: [] },
  { id: 'theorist', name: 'Theoretical physicist', skills: ['Theoretical mathematics or statistics'], quantum: ['Quantum algorithm development', 'Quantum science (chemistry, physics, etc.)'] },
  { id: 'cryo-engineer', name: 'Cryogenics engineer or scientist', skills: ['Cryogenic components or systems', 'Product development'], quantum: [] },
  { id: 'sales', name: 'Product sales or marketing', skills: ['Business development', 'Product development', 'Sales and marketing'], quantum: [] },
  { id: 'architect', name: 'System architect or designer', skills: ['Systems architecture'], quantum: [] },
  { id: 'tech-sales', name: 'Technical sales or marketing', skills: ['Sales and marketing'], quantum: [] },
];

export function role(id: string) {
  const found = ROLES.find((r) => r.id === id);
  if (!found) throw new InputError('Choose a role from the list.');
  return found;
}

export const mathLab: MathLab = {
  controls: [{ key: 'role', label: 'Job role in the 2020 survey', initial: 'ec-scientist', options: ROLES.map((r) => ({ value: r.id, label: r.name })) }],
  run: (values) => {
    const { skills, quantum } = role(values.role);
    const all = [...quantum, ...skills].sort();
    return [
      { label: 'Skills marked as primary by more than half', value: all.length ? all.join('; ') : 'No skill passed one half' },
      { label: 'Of these, quantum skills in the survey’s sense', value: quantum.length ? quantum.join('; ') : 'None' },
    ];
  },
};

// Percent of job ads that named at least one quantum skill, Canada, UK and US, 2023-24
// (EPO and OECD 2025, PDF p. 94). Python is given there as roughly one third over 2021-2024.
export const ADS = { communication: 45, python: 33 };

const choices = ['Python', 'Communication'] as const;
export const guess = makeGuess({
  question: 'Job ads in Canada, the UK and the US that named a quantum skill, 2023-24: which did more of them name, Python or communication?',
  choices,
  answer: ADS.communication > ADS.python ? 1 : 0,
  why: 'Communication was in 45% of them. Python was in roughly one third over 2021 to 2024.',
});
