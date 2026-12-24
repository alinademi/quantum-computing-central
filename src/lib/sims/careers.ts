// Share of companies that reported a job type, not share of jobs.
// Fox, Zwickl and Lewandowski, arXiv:2006.16444v2, Fig. 2(a), p. 6: 21 US companies, fall 2019.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const COMPANIES = 21;
export const JOB_TYPES = [
  { id: 'engineer', name: 'Engineer', percent: 95 },
  { id: 'experimental', name: 'Experimental scientist', percent: 86 },
  { id: 'theorist', name: 'Theorist', percent: 57 },
  { id: 'technician', name: 'Technician', percent: 43 },
  { id: 'application', name: 'Application researcher', percent: 33 },
  { id: 'sales', name: 'Sales', percent: 19 },
  { id: 'business', name: 'Business development', percent: 10 },
  { id: 'support', name: 'Technical support', percent: 10 },
] as const;

export function companies(id: string): number {
  const job = JOB_TYPES.find((j) => j.id === id);
  if (!job) throw new InputError('Choose a job type from the list.');
  return Math.round((job.percent * COMPANIES) / 100);
}

export const mathLab: MathLab = {
  controls: [{ key: 'job', label: 'Job type', initial: 'engineer', options: JOB_TYPES.map((j) => ({ value: j.id, label: j.name })) }],
  run: (values) => {
    const n = companies(values.job);
    const job = JOB_TYPES.find((j) => j.id === values.job)!;
    return [
      { label: 'Share of companies that had this job type', value: `${job.percent}%` },
      { label: 'As a number of companies', value: `about ${n} of ${COMPANIES}` },
      { label: 'Share of all jobs', value: 'Not measured' },
      { label: 'Openings or pay', value: 'Not in this study' },
    ];
  },
};

const choices = ['95% of the jobs were engineering jobs', `${companies('engineer')} of the ${COMPANIES} companies had engineers`];
export const guess = makeGuess({
  question: 'A study says 95% of companies had engineers. What does it mean?',
  choices,
  answer: 1,
  why: 'The share is of companies. One engineer is enough for a company to count, so it says nothing about how many of the jobs are engineering jobs.',
});
