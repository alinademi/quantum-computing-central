// A lookup of official migration dates, as read on 24 December 2026. The page lists the same documents.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const CHECKED = '24 December 2026';

/** A date is "due" from the year it falls in; "after 31 December 2030" counts in 2030, its cut-off day. */
export const ISSUERS = [
  {
    id: 'nist', name: 'US: NIST', document: 'IR 8547, October 2026', status: 'Final report, not a law',
    binds: 'It says what NIST standards and guidelines will allow',
    dates: [
      [2030, 'after 31 December 2030: ECDSA, EdDSA, RSA, DH, MQV and ECDH are deprecated'],
      [2035, 'after 31 December 2035: all of these are disallowed'],
    ],
  },
  {
    id: 'order', name: 'US: Executive Order 14412', document: 'Executive order, 22 June 2026', status: 'Executive order; it tells OMB to require the agency dates',
    binds: 'Federal agencies, for high value assets and high impact systems, national security systems left out',
    dates: [
      [2027, 'by 31 December 2027: NIST completes its own pilot'],
      [2030, 'by 31 December 2030: PQC key establishment'],
      [2031, 'by 31 December 2031: PQC digital signatures'],
    ],
  },
  {
    id: 'omb', name: 'US: OMB', document: 'Memo M-26-15, 24 June 2026', status: 'Policy memo',
    binds: 'Federal agencies, national security systems left out',
    dates: [
      [2030, 'by 2 January 2030: support TLS 1.3 or later'],
      [2030, 'by 31 December 2030: reduce as much quantum risk as feasible'],
      [2031, '2031: signatures for the highest-priority systems'],
      [2035, 'by 2035: the remaining systems'],
    ],
  },
  {
    id: 'uk', name: 'UK: NCSC', document: 'Timelines for migration, 20 March 2025', status: 'Guidance',
    binds: 'Relevant to all organisations; written mainly for large ones, critical infrastructure and specialised IT',
    dates: [
      [2028, 'by 2028: discovery and a first plan'],
      [2031, 'by 2031: the most urgent migration and a complete plan'],
      [2035, 'by 2035: migration complete'],
    ],
  },
  {
    id: 'eu', name: 'EU: coordinated roadmap', document: 'Roadmap part 1, version 1.1, 11 June 2025', status: 'Recommendations, not a law',
    binds: 'Addressed to Member States',
    dates: [
      [2026, 'by 31 December 2026: first steps and national roadmaps'],
      [2030, 'by 31 December 2030: high-risk uses moved'],
      [2035, 'by 31 December 2035: medium-risk uses moved, low-risk as far as feasible'],
    ],
  },
  {
    id: 'canada', name: 'Canada: Treasury Board', document: 'Policy implementation notice, in effect from 9 October 2025', status: 'Government policy',
    binds: 'Government of Canada departments and agencies',
    dates: [
      [2026, 'by 1 April 2026: first plan, reporting, contract clauses'],
      [2027, 'by 1 April 2027: updated plan'],
      [2028, 'by 1 April 2028: records updated, urgent systems identified, moves begun'],
      [2031, 'by the end of 2031: high-priority systems moved'],
      [2035, 'by the end of 2035: remaining systems moved'],
    ],
  },
] as const;

export const YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];

export function lookup(id: string, year: number) {
  const issuer = ISSUERS.find((i) => i.id === id);
  if (!issuer || !YEARS.includes(year)) throw new InputError('Choose a body and a year from the lists.');
  const list = (keep: (y: number) => boolean) => issuer.dates.filter(([y]) => keep(y)).map(([, text]) => text).join('; ') || 'none';
  return { issuer, reached: list((y) => y <= year), ahead: list((y) => y > year) };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'body', label: 'Body', initial: 'nist', options: ISSUERS.map((i) => ({ value: i.id, label: i.name })) },
    { key: 'year', label: 'Year', initial: '2030', options: YEARS.map((y) => ({ value: String(y), label: String(y) })) },
  ],
  run: ({ body, year }) => {
    const { issuer, reached, ahead } = lookup(String(body), Number(year));
    return [
      { label: 'Document', value: issuer.document },
      { label: 'Status', value: issuer.status },
      { label: 'Applies to', value: issuer.binds },
      { label: `Dates that fall by the end of ${year}`, value: reached },
      { label: 'Later dates', value: ahead },
      { label: 'Checked', value: `${CHECKED}. Not legal advice.` },
    ];
  },
};

const CHOICES = ['No', 'Yes, everywhere', 'Yes, for every company in the UK, EU and US'];
export const guess = makeGuess({
  question: 'NIST, the UK centre and the EU roadmap all name 2035. Does that make 2035 a legal deadline for every company?',
  choices: CHOICES,
  answer: 0,
  why: 'One is a report on what NIST standards allow, one is guidance and one is a recommendation to Member States.',
});
