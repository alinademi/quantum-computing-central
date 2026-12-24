// Do independent faults explain a wafer's count of good devices? Counts from Neyens and others,
// arXiv:2307.04812v2, Table 1: 232 devices of 16 dot sites each, 12 in the qubit row and 4 sensors.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export const wafer = { devices: 232, sites: 16, sensorSites: 4, failed: 9, goodDevices: 223 };

/** Chance that one site fails, and that a device is good, if every site that can fail does so alone. */
export function model(failed: number, spots: number) {
  const q = failed / (wafer.devices * spots);
  const good = (1 - q) ** spots;
  return { q, good, twoOrMore: 1 - good - spots * q * (1 - q) ** (spots - 1) };
}

/** Fewest and most good devices that a count of failed sites allows, however they are placed. */
export const range = (failed: number, spots: number) => ({
  fewest: wafer.devices - Math.min(failed, wafer.devices),
  most: wafer.devices - Math.ceil(failed / spots),
});

export const mathLab: MathLab = {
  controls: [
    { key: 'failed', label: 'Failed dot sites on the wafer', initial: String(wafer.failed) },
    {
      key: 'where', label: 'Sites that can fail in each device', initial: 'all',
      options: [{ value: 'all', label: 'Any of the 16' }, { value: 'sensor', label: 'Only the 4 sensor sites' }],
    },
  ],
  run: (values) => {
    if (values.where !== 'all' && values.where !== 'sensor') throw new InputError('Choose which sites can fail from the list.');
    const failed = parseBoundedDecimal(numericInput(values.failed), 'Failed dot sites', 0, 200, 8);
    if (!Number.isInteger(failed)) throw new InputError('Failed dot sites: enter a whole number.');
    const spots = values.where === 'all' ? wafer.sites : wafer.sensorSites;
    const { q, good, twoOrMore } = model(failed, spots);
    const { fewest, most } = range(failed, spots);
    return [
      { label: 'Chance that one site fails', value: `${(100 * q).toFixed(2)}%` },
      { label: 'Share of good devices, if sites fail on their own', value: `${(100 * good).toFixed(1)}%` },
      { label: 'Good devices expected, out of 232', value: (wafer.devices * good).toFixed(1) },
      { label: 'Devices expected with two or more failed sites', value: (wafer.devices * twoOrMore).toFixed(2) },
      { label: 'Fewest and most good devices this count allows', value: `${fewest} to ${most}` },
    ];
  },
};

const share = String(Math.round(100 * model(wafer.failed, wafer.sites).good));
const choices = ['99.8%', '96%', '50%'];

export const guess = makeGuess({
  question: '3,703 of 3,712 dot sites work, and a device has 16. If sites fail on their own, about what share of devices are fully good?',
  choices,
  answer: choices.indexOf(`${share}%`),
  why: 'A device needs all 16 sites. (3703/3712) to the power 16 is about 0.96, so a site share of 99.8% becomes a device share of 96%.',
});
