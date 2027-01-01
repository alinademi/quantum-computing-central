// "Give each person the right chances": a fair coin is thrown and covered; each person knows something else about it. No DOM.
// Ann looks. Ben hears nothing. Cy hears from a friend who names the right side 8 times in 10, whatever the side.
// This is a round that shows 1, and the friend said 1. Chance of 1 for each, given what that person knows:
// Ann 1; Ben 1/2; Cy (1/2·0.8)/(1/2·0.8 + 1/2·0.2) = 0.8.
export const FRIEND = 0.8;
export const PEOPLE = [
  { name: 'Ann', knows: 'looked and saw 1', truth: 100 },
  { name: 'Ben', knows: 'knows nothing', truth: 50 },
  { name: 'Cy', knows: 'was told "1" by a friend who is right 8 times in 10', truth: 80 },
] as const;
export const SLIDER = { min: 0, max: 100, step: 10 } as const;
export const START = [50, 50, 50] as const;
export const ROUNDS = 2000;

/** Play many rounds. For each person: of the rounds in which that person knew the same as now, the share that showed 1. */
export function play(random: () => number, rounds = ROUNDS): number[] {
  const ones = [0, 0, 0], all = [0, 0, 0];
  for (let i = 0; i < rounds; i++) {
    const coin = random() < 0.5 ? 1 : 0, said = random() < FRIEND ? coin : 1 - coin;
    [coin === 1, true, said === 1].forEach((same, who) => { if (same) { all[who]++; ones[who] += coin; } });
  }
  return ones.map((n, who) => (all[who] ? n / all[who] : 0));
}

const n = (percent: number): string => String(+(percent / 100).toFixed(1));
/** The pair of chances as the lesson writes it, the chance of 0 first. */
export const pair = (percent: number): string => `${n(100 - percent)}|0⟩ + ${n(percent)}|1⟩`;

export function report(set: readonly number[], played: boolean): string {
  if (!played) return 'The coin lies covered. How likely is a 1, for each of them? Set the three sliders, then play.';
  const off = PEOPLE.filter((p, i) => set[i] !== p.truth).map((p) => p.name);
  if (!off.length) return 'All three fit. One coin, three different pairs of chances, and each is right for the person who holds it. The coin did not change, only what they know.';
  return `Each bar shows how often it was 1 in rounds where that person knew the same as now. ${off.length === 1 ? `Move ${off[0]}'s slider to the bar.` : `Move the sliders of ${off.slice(0, -1).join(', ')} and ${off.at(-1)} to their bars.`}`;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(START, false), report([0, 0, 0], true), report([100, 50, 80], true)];
