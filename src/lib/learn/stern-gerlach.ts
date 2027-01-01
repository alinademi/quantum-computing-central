// "Join the beams again": atoms in the state Z up pass an X magnet, the two beams are joined, and a Z magnet counts. No DOM.
// |0⟩ = (|+x⟩ + |−x⟩)/√2. If each beam carries a path state and C is the overlap of the two path states after the join,
// tracing out the path gives P(up) = (1 + C)/2. A detector makes C = 0. A wall stops one beam, half the atoms; the rest
// are |+x⟩ (or |−x⟩), so a Z magnet gives each answer half the time.

export const CHOICES = ['nothing', 'detector', 'wall'] as const;
export type Choice = (typeof CHOICES)[number];

/** Out of 100 atoms sent in, on average. */
export function counts(choice: Choice): { up: number; down: number; stopped: number } {
  const stopped = choice === 'wall' ? 50 : 0;
  const up = (100 - stopped) * (choice === 'nothing' ? 1 : 0.5);
  return { up, down: 100 - stopped - up, stopped };
}

/** What stands before the reader does anything: the experiment, not yet the lesson of it. */
export const first = (): string => `Every atom goes in as "Z up". The first sideways magnet splits the beam in two, the second joins it again. Then the Z magnet counts ${counts('nothing').up} of 100 up. Now put something into one beam.`;

export function report(choice: Choice): string {
  const { up, down, stopped } = counts(choice);
  if (choice === 'detector') return `The detector lets every atom through, but now something records which beam it took. On average ${up} come out up and ${down} down: the old answer is lost.`;
  if (choice === 'wall') return `The wall stops ${stopped} of 100. Of the rest, on average ${up} come out up and ${down} down: the old answer is lost. Blocking a beam makes a new state.`;
  return `Nothing can tell which beam an atom took, so joining brings the old state back: ${up} of 100 are up. The sideways magnet alone wiped nothing.`;
}
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...CHOICES.map(report)];
