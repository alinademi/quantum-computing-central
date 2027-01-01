// "When may Alice speak?": one spy who measures every photon and sends on what she saw, and three moments to say the bases. No DOM.
// Ideal devices, kept photons only: Bob reads each one in Alice's basis.
export const N = 10;
export const MOMENTS = ['Before the spy has them', 'Before Bob has them', 'After Bob measured'] as const;
export type Photon = { alice: number; spy: number | null; bob: number };

/** Does she know the basis when she measures? At the second moment only if she can keep the photons and wait. */
export const knows = (moment: number, waits: boolean): boolean => moment === 0 || (moment === 1 && waits);
const coin = (random: () => number) => (random() < 0.5 ? 1 : 0);
/** One kept photon. `spy` is the bit she is sure of once the bases are out, or null. */
export function photon(known: boolean, random: () => number): Photon {
  const alice = coin(random), same = known || random() < 0.5;
  // In the right basis she reads the bit and changes nothing. In the wrong one both her reading and Bob's are coin flips.
  return same ? { alice, spy: alice, bob: alice } : { alice, spy: null, bob: coin(random) };
}
export const send = (moment: number, waits: boolean, random: () => number): Photon[] => Array.from({ length: N }, () => photon(knows(moment, waits), random));

export const first = (): string => 'Bob needs Alice\'s bases, and the spy hears them too. When should Alice say them? Try a moment.';
/** `seen`: the moments tried so far against a spy who can wait. */
export function report(run: readonly Photon[], moment: number, waits: boolean, seen: ReadonlySet<number>): string {
  const sure = run.filter((p) => p.spy !== null).length, wrong = run.filter((p) => p.bob !== p.alice).length;
  if (knows(moment, waits)) return `The spy heard the bases ${moment ? 'while she kept the photons' : 'in time'}. She is sure of all ${N} bits and leaves no error. ${seen.size > 2 ? 'Which moment stops her?' : 'Try a later moment.'}`;
  const had = `The spy had to guess the bases. She is sure of ${sure} of ${N} bits, and Bob has ${wrong} wrong${wrong ? '' : ': this time she was lucky'}.`;
  if (moment === 1) return `${had} But what if she can keep the photons and wait?`;
  return seen.size > 2 ? `${had} Here even a spy who can wait must guess: speak only after Bob measured.` : `${had} Do the other moments stop her too, if she can wait?`;
}
/** Reports of each kind, for the room the lab keeps. */
export const reports = (): string[] => {
  const all = new Set([0, 1, 2]), runs = ([0, 1] as const).map((bob): Photon[] => Array.from({ length: N }, () => ({ alice: 1, spy: 1, bob })));
  return [first(), ...runs.flatMap((run) => [0, 1, 2].flatMap((m) => [false, true].flatMap((w) => [report(run, m, w, all), report(run, m, w, new Set())])))];
};
