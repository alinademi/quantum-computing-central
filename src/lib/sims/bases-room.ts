// The room kept for the readout of the measurement-bases lab, worked out apart from the words in bases.ts.
import { NAMED, STATE_IDS, describe } from './bases.ts';

/** Reports that between them are as long as any axis can give, for the room kept from the start. */
export const roomReports = (): string[] => STATE_IDS.flatMap((id) => [...Object.values(NAMED), { tilt: 135, turn: 315 }, { tilt: 100, turn: 190 }].map((a) => describe(id, a, [500, 500])));
